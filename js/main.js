// Главный файл приложения для виртуального макияжа

class MakeupApp {
    constructor() {
        this.makeupTemplates = new MakeupTemplates();
        this.faceDetection = new FaceDetection();
        this.makeupEffects = null;
        this.currentImage = null;
        this.currentFaceFeatures = null;
        this.selectedTemplate = null;

        this.initializeElements();
        this.bindEvents();
        this.loadTemplates();
        this.initializeFaceDetection();
    }

    initializeElements() {
        // Получаем все необходимые элементы DOM
        this.uploadSection = document.getElementById('uploadSection');
        this.appWorkspace = document.getElementById('appWorkspace');
        this.uploadArea = document.getElementById('uploadArea');
        this.uploadBtn = document.getElementById('uploadBtn');
        this.imageInput = document.getElementById('imageInput');
        this.userImage = document.getElementById('userImage');
        this.mainCanvas = document.getElementById('mainCanvas');
        this.templatesGrid = document.getElementById('templatesGrid');
        this.resetBtn = document.getElementById('resetBtn');
        this.downloadBtn = document.getElementById('downloadBtn');
        this.loadingOverlay = document.getElementById('loadingOverlay');

        // Инициализируем MakeupEffects с canvas
        this.makeupEffects = new MakeupEffects(this.mainCanvas);
    }

    bindEvents() {
        // События для загрузки изображения
        this.uploadBtn.addEventListener('click', () => this.imageInput.click());
        this.imageInput.addEventListener('change', (e) => this.handleImageUpload(e));
        
        // Drag & Drop события
        this.uploadArea.addEventListener('dragover', (e) => this.handleDragOver(e));
        this.uploadArea.addEventListener('dragleave', (e) => this.handleDragLeave(e));
        this.uploadArea.addEventListener('drop', (e) => this.handleDrop(e));

        // События для кнопок управления
        this.resetBtn.addEventListener('click', () => this.resetMakeup());
        this.downloadBtn.addEventListener('click', () => this.downloadImage());

        // События для категорий шаблонов
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleCategoryChange(e));
        });
    }

    async initializeFaceDetection() {
        this.showLoading('Загружаем модели для распознавания лица...');
        try {
            await this.faceDetection.loadModels();
        } catch (error) {
            console.warn('Face detection models not available, using fallback');
        }
        this.hideLoading();
    }

    loadTemplates() {
        const templates = this.makeupTemplates.getAllTemplates();
        this.renderTemplates(templates);
    }

    renderTemplates(templates) {
        this.templatesGrid.innerHTML = '';
        
        templates.forEach(template => {
            const templateElement = document.createElement('div');
            templateElement.className = 'template-item';
            templateElement.dataset.templateId = template.id;
            
            templateElement.innerHTML = `
                <div class="template-preview">
                    ${template.icon}
                </div>
                <div class="template-name">${template.name}</div>
            `;
            
            templateElement.addEventListener('click', () => this.selectTemplate(template));
            this.templatesGrid.appendChild(templateElement);
        });
    }

    handleCategoryChange(e) {
        // Обновляем активную категорию
        document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        
        // Загружаем шаблоны для выбранной категории
        const category = e.target.dataset.category;
        const templates = this.makeupTemplates.getTemplatesByCategory(category);
        this.renderTemplates(templates);
        
        // Сбрасываем выбранный шаблон
        this.clearTemplateSelection();
    }

    handleDragOver(e) {
        e.preventDefault();
        this.uploadArea.classList.add('dragover');
    }

    handleDragLeave(e) {
        e.preventDefault();
        this.uploadArea.classList.remove('dragover');
    }

    handleDrop(e) {
        e.preventDefault();
        this.uploadArea.classList.remove('dragover');
        
        const files = e.dataTransfer.files;
        if (files.length > 0 && files[0].type.startsWith('image/')) {
            this.processImage(files[0]);
        }
    }

    handleImageUpload(e) {
        const file = e.target.files[0];
        if (file && file.type.startsWith('image/')) {
            this.processImage(file);
        }
    }

    async processImage(file) {
        this.showLoading('Обрабатываем изображение...');
        
        try {
            // Создаем URL для изображения
            const imageUrl = URL.createObjectURL(file);
            
            // Загружаем изображение
            const img = new Image();
            img.onload = async () => {
                this.currentImage = img;
                
                // Устанавливаем изображение в canvas
                this.makeupEffects.setImage(img);
                
                // Анализируем лицо
                this.showLoading('Анализируем черты лица...');
                this.currentFaceFeatures = await this.faceDetection.detectFace(img);
                
                // Показываем рабочее пространство
                this.showWorkspace();
                this.hideLoading();
                
                // Освобождаем URL
                URL.revokeObjectURL(imageUrl);
            };
            
            img.onerror = () => {
                this.hideLoading();
                alert('Ошибка при загрузке изображения. Попробуйте другой файл.');
            };
            
            img.src = imageUrl;
        } catch (error) {
            this.hideLoading();
            console.error('Error processing image:', error);
            alert('Произошла ошибка при обработке изображения.');
        }
    }

    selectTemplate(template) {
        if (!this.currentImage || !this.currentFaceFeatures) {
            alert('Сначала загрузите фотографию');
            return;
        }

        this.selectedTemplate = template;
        
        // Обновляем визуальное выделение
        document.querySelectorAll('.template-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-template-id="${template.id}"]`).classList.add('active');
        
        // Применяем макияж
        this.showLoading('Применяем макияж...');
        setTimeout(() => {
            this.makeupEffects.applyMakeupTemplate(template, this.currentFaceFeatures);
            this.hideLoading();
        }, 100);
    }

    resetMakeup() {
        if (this.makeupEffects) {
            this.makeupEffects.resetToOriginal();
            this.clearTemplateSelection();
        }
    }

    clearTemplateSelection() {
        document.querySelectorAll('.template-item').forEach(item => {
            item.classList.remove('active');
        });
        this.selectedTemplate = null;
    }

    downloadImage() {
        if (this.makeupEffects && this.currentImage) {
            const templateName = this.selectedTemplate ? this.selectedTemplate.name : 'original';
            this.makeupEffects.downloadImage(`makeup-${templateName}-${Date.now()}.png`);
        }
    }

    showWorkspace() {
        this.uploadSection.style.display = 'none';
        this.appWorkspace.style.display = 'block';
    }

    showUploadSection() {
        this.uploadSection.style.display = 'flex';
        this.appWorkspace.style.display = 'none';
    }

    showLoading(message = 'Загрузка...') {
        this.loadingOverlay.style.display = 'flex';
        const loadingText = this.loadingOverlay.querySelector('p');
        if (loadingText) {
            loadingText.textContent = message;
        }
    }

    hideLoading() {
        this.loadingOverlay.style.display = 'none';
    }

    // Метод для возврата к загрузке нового изображения
    loadNewImage() {
        this.currentImage = null;
        this.currentFaceFeatures = null;
        this.selectedTemplate = null;
        this.imageInput.value = '';
        this.showUploadSection();
    }
}

// Инициализируем приложение после загрузки DOM
document.addEventListener('DOMContentLoaded', () => {
    const app = new MakeupApp();
    
    // Делаем приложение доступным глобально для отладки
    window.makeupApp = app;
});

// Добавляем обработчик для кнопки "Загрузить новое фото" (если понадобится)
document.addEventListener('keydown', (e) => {
    // Нажатие Escape для сброса
    if (e.key === 'Escape' && window.makeupApp) {
        window.makeupApp.resetMakeup();
    }
});