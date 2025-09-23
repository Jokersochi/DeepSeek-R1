// Шаблоны макияжа для приложения

class MakeupTemplates {
    constructor() {
        this.templates = [
            // Натуральный макияж
            {
                id: 'natural-1',
                name: 'Дневной',
                category: 'natural',
                icon: '🌸',
                effects: {
                    lipstick: { color: '#ff9999', opacity: 0.6, blur: 2 },
                    eyeshadow: { color: '#d4b5a0', opacity: 0.4, blur: 3 },
                    blush: { color: '#ff9999', opacity: 0.3, blur: 4 },
                    eyeliner: { color: '#8b4513', opacity: 0.7, thickness: 1 }
                }
            },
            {
                id: 'natural-2',
                name: 'Свежий',
                category: 'natural',
                icon: '🍃',
                effects: {
                    lipstick: { color: '#ff7f7f', opacity: 0.5, blur: 2 },
                    eyeshadow: { color: '#e6d3c7', opacity: 0.3, blur: 3 },
                    blush: { color: '#ffb3ba', opacity: 0.4, blur: 5 },
                    eyeliner: { color: '#654321', opacity: 0.6, thickness: 1 }
                }
            },
            {
                id: 'natural-3',
                name: 'Нюдовый',
                category: 'natural',
                icon: '🤎',
                effects: {
                    lipstick: { color: '#d2b48c', opacity: 0.7, blur: 1 },
                    eyeshadow: { color: '#deb887', opacity: 0.5, blur: 2 },
                    blush: { color: '#deb887', opacity: 0.3, blur: 4 },
                    eyeliner: { color: '#8b7355', opacity: 0.5, thickness: 1 }
                }
            },

            // Вечерний макияж
            {
                id: 'evening-1',
                name: 'Элегантный',
                category: 'evening',
                icon: '🌙',
                effects: {
                    lipstick: { color: '#8b0000', opacity: 0.8, blur: 1 },
                    eyeshadow: { color: '#4b0082', opacity: 0.7, blur: 2 },
                    blush: { color: '#cd5c5c', opacity: 0.5, blur: 3 },
                    eyeliner: { color: '#000000', opacity: 0.9, thickness: 2 }
                }
            },
            {
                id: 'evening-2',
                name: 'Смоки',
                category: 'evening',
                icon: '🖤',
                effects: {
                    lipstick: { color: '#800020', opacity: 0.9, blur: 1 },
                    eyeshadow: { color: '#2f4f4f', opacity: 0.8, blur: 3 },
                    blush: { color: '#a0522d', opacity: 0.4, blur: 4 },
                    eyeliner: { color: '#000000', opacity: 1.0, thickness: 3 }
                }
            },
            {
                id: 'evening-3',
                name: 'Драматичный',
                category: 'evening',
                icon: '🔥',
                effects: {
                    lipstick: { color: '#dc143c', opacity: 0.9, blur: 1 },
                    eyeshadow: { color: '#800080', opacity: 0.8, blur: 2 },
                    blush: { color: '#b22222', opacity: 0.6, blur: 3 },
                    eyeliner: { color: '#000000', opacity: 1.0, thickness: 3 }
                }
            },

            // Гламурный макияж
            {
                id: 'glamour-1',
                name: 'Золотой',
                category: 'glamour',
                icon: '✨',
                effects: {
                    lipstick: { color: '#ff6347', opacity: 0.8, blur: 1 },
                    eyeshadow: { color: '#ffd700', opacity: 0.7, blur: 2 },
                    blush: { color: '#ff69b4', opacity: 0.5, blur: 3 },
                    eyeliner: { color: '#b8860b', opacity: 0.8, thickness: 2 },
                    highlight: { color: '#ffd700', opacity: 0.6, blur: 2 }
                }
            },
            {
                id: 'glamour-2',
                name: 'Розовый',
                category: 'glamour',
                icon: '💎',
                effects: {
                    lipstick: { color: '#ff1493', opacity: 0.9, blur: 1 },
                    eyeshadow: { color: '#ff69b4', opacity: 0.8, blur: 2 },
                    blush: { color: '#ff69b4', opacity: 0.6, blur: 3 },
                    eyeliner: { color: '#8b008b', opacity: 0.9, thickness: 2 },
                    highlight: { color: '#ffc0cb', opacity: 0.7, blur: 2 }
                }
            },
            {
                id: 'glamour-3',
                name: 'Бронзовый',
                category: 'glamour',
                icon: '🥉',
                effects: {
                    lipstick: { color: '#cd853f', opacity: 0.8, blur: 1 },
                    eyeshadow: { color: '#d2691e', opacity: 0.7, blur: 2 },
                    blush: { color: '#cd853f', opacity: 0.5, blur: 4 },
                    eyeliner: { color: '#8b4513', opacity: 0.8, thickness: 2 },
                    highlight: { color: '#daa520', opacity: 0.6, blur: 2 }
                }
            }
        ];
    }

    getAllTemplates() {
        return this.templates;
    }

    getTemplatesByCategory(category) {
        if (category === 'all') {
            return this.templates;
        }
        return this.templates.filter(template => template.category === category);
    }

    getTemplateById(id) {
        return this.templates.find(template => template.id === id);
    }

    getCategories() {
        const categories = [...new Set(this.templates.map(template => template.category))];
        return [
            { id: 'all', name: 'Все', icon: '🎨' },
            { id: 'natural', name: 'Натуральный', icon: '🌿' },
            { id: 'evening', name: 'Вечерний', icon: '🌙' },
            { id: 'glamour', name: 'Гламур', icon: '✨' }
        ];
    }
}

// Экспортируем класс для использования в других модулях
window.MakeupTemplates = MakeupTemplates;