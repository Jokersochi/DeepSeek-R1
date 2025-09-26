// Модуль для применения эффектов макияжа на canvas

class MakeupEffects {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.originalImageData = null;
        this.currentTemplate = null;
    }

    setImage(imageElement) {
        // Устанавливаем размеры canvas под изображение
        this.canvas.width = imageElement.naturalWidth;
        this.canvas.height = imageElement.naturalHeight;
        
        // Рисуем оригинальное изображение
        this.ctx.drawImage(imageElement, 0, 0);
        
        // Сохраняем оригинальные данные изображения
        this.originalImageData = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
    }

    resetToOriginal() {
        if (this.originalImageData) {
            this.ctx.putImageData(this.originalImageData, 0, 0);
        }
        this.currentTemplate = null;
    }

    applyMakeupTemplate(template, faceFeatures) {
        if (!this.originalImageData || !faceFeatures) {
            console.warn('No image data or face features available');
            return;
        }

        // Сбрасываем к оригиналу
        this.resetToOriginal();
        this.currentTemplate = template;

        // Применяем каждый эффект макияжа
        const effects = template.effects;

        // Румяна (применяем первыми, чтобы они были под другими эффектами)
        if (effects.blush) {
            this.applyBlush(effects.blush, faceFeatures.leftCheek, faceFeatures.rightCheek);
        }

        // Тени для век
        if (effects.eyeshadow) {
            this.applyEyeshadow(effects.eyeshadow, faceFeatures.leftEyelid, faceFeatures.rightEyelid);
        }

        // Подводка для глаз
        if (effects.eyeliner) {
            this.applyEyeliner(effects.eyeliner, faceFeatures.leftEye, faceFeatures.rightEye);
        }

        // Помада
        if (effects.lipstick) {
            this.applyLipstick(effects.lipstick, faceFeatures.lips);
        }

        // Хайлайтер (если есть)
        if (effects.highlight) {
            this.applyHighlight(effects.highlight, faceFeatures);
        }
    }

    applyLipstick(lipstickConfig, lipsRegion) {
        if (!lipsRegion) return;

        this.ctx.save();
        
        // Устанавливаем режим наложения
        this.ctx.globalCompositeOperation = 'multiply';
        this.ctx.globalAlpha = lipstickConfig.opacity;

        // Создаем градиент для губ
        const gradient = this.ctx.createRadialGradient(
            lipsRegion.x + lipsRegion.width / 2,
            lipsRegion.y + lipsRegion.height / 2,
            0,
            lipsRegion.x + lipsRegion.width / 2,
            lipsRegion.y + lipsRegion.height / 2,
            Math.max(lipsRegion.width, lipsRegion.height) / 2
        );
        
        gradient.addColorStop(0, lipstickConfig.color);
        gradient.addColorStop(1, this.adjustColorAlpha(lipstickConfig.color, 0.3));

        this.ctx.fillStyle = gradient;
        
        // Рисуем эллипс для губ с размытием
        if (lipstickConfig.blur > 0) {
            this.ctx.filter = `blur(${lipstickConfig.blur}px)`;
        }
        
        this.ctx.beginPath();
        this.ctx.ellipse(
            lipsRegion.x + lipsRegion.width / 2,
            lipsRegion.y + lipsRegion.height / 2,
            lipsRegion.width / 2,
            lipsRegion.height / 2,
            0, 0, 2 * Math.PI
        );
        this.ctx.fill();
        
        this.ctx.restore();
    }

    applyEyeshadow(eyeshadowConfig, leftEyelid, rightEyelid) {
        if (!leftEyelid || !rightEyelid) return;

        this.ctx.save();
        this.ctx.globalCompositeOperation = 'multiply';
        this.ctx.globalAlpha = eyeshadowConfig.opacity;

        if (eyeshadowConfig.blur > 0) {
            this.ctx.filter = `blur(${eyeshadowConfig.blur}px)`;
        }

        // Применяем тени на оба века
        [leftEyelid, rightEyelid].forEach(eyelid => {
            const gradient = this.ctx.createRadialGradient(
                eyelid.x + eyelid.width / 2,
                eyelid.y + eyelid.height / 2,
                0,
                eyelid.x + eyelid.width / 2,
                eyelid.y + eyelid.height / 2,
                Math.max(eyelid.width, eyelid.height) / 2
            );
            
            gradient.addColorStop(0, eyeshadowConfig.color);
            gradient.addColorStop(1, this.adjustColorAlpha(eyeshadowConfig.color, 0.1));

            this.ctx.fillStyle = gradient;
            this.ctx.beginPath();
            this.ctx.ellipse(
                eyelid.x + eyelid.width / 2,
                eyelid.y + eyelid.height / 2,
                eyelid.width / 2,
                eyelid.height / 2,
                0, 0, 2 * Math.PI
            );
            this.ctx.fill();
        });

        this.ctx.restore();
    }

    applyBlush(blushConfig, leftCheek, rightCheek) {
        if (!leftCheek || !rightCheek) return;

        this.ctx.save();
        this.ctx.globalCompositeOperation = 'multiply';
        this.ctx.globalAlpha = blushConfig.opacity;

        if (blushConfig.blur > 0) {
            this.ctx.filter = `blur(${blushConfig.blur}px)`;
        }

        // Применяем румяна на обе щеки
        [leftCheek, rightCheek].forEach(cheek => {
            const gradient = this.ctx.createRadialGradient(
                cheek.x + cheek.width / 2,
                cheek.y + cheek.height / 2,
                0,
                cheek.x + cheek.width / 2,
                cheek.y + cheek.height / 2,
                Math.max(cheek.width, cheek.height) / 2
            );
            
            gradient.addColorStop(0, blushConfig.color);
            gradient.addColorStop(1, this.adjustColorAlpha(blushConfig.color, 0.1));

            this.ctx.fillStyle = gradient;
            this.ctx.beginPath();
            this.ctx.ellipse(
                cheek.x + cheek.width / 2,
                cheek.y + cheek.height / 2,
                cheek.width / 2,
                cheek.height / 2,
                0, 0, 2 * Math.PI
            );
            this.ctx.fill();
        });

        this.ctx.restore();
    }

    applyEyeliner(eyelinerConfig, leftEye, rightEye) {
        if (!leftEye || !rightEye) return;

        this.ctx.save();
        this.ctx.globalCompositeOperation = 'multiply';
        this.ctx.globalAlpha = eyelinerConfig.opacity;
        this.ctx.strokeStyle = eyelinerConfig.color;
        this.ctx.lineWidth = eyelinerConfig.thickness;
        this.ctx.lineCap = 'round';

        // Рисуем подводку для обоих глаз
        [leftEye, rightEye].forEach(eye => {
            this.ctx.beginPath();
            // Верхняя линия подводки
            this.ctx.moveTo(eye.x, eye.y + eye.height / 3);
            this.ctx.quadraticCurveTo(
                eye.x + eye.width / 2,
                eye.y,
                eye.x + eye.width,
                eye.y + eye.height / 3
            );
            this.ctx.stroke();
        });

        this.ctx.restore();
    }

    applyHighlight(highlightConfig, faceFeatures) {
        if (!faceFeatures) return;

        this.ctx.save();
        this.ctx.globalCompositeOperation = 'screen';
        this.ctx.globalAlpha = highlightConfig.opacity;

        if (highlightConfig.blur > 0) {
            this.ctx.filter = `blur(${highlightConfig.blur}px)`;
        }

        // Хайлайтер на переносице
        const noseHighlight = {
            x: faceFeatures.face.x + faceFeatures.face.width * 0.45,
            y: faceFeatures.face.y + faceFeatures.face.height * 0.35,
            width: faceFeatures.face.width * 0.1,
            height: faceFeatures.face.height * 0.25
        };

        this.ctx.fillStyle = highlightConfig.color;
        this.ctx.beginPath();
        this.ctx.ellipse(
            noseHighlight.x + noseHighlight.width / 2,
            noseHighlight.y + noseHighlight.height / 2,
            noseHighlight.width / 2,
            noseHighlight.height / 2,
            0, 0, 2 * Math.PI
        );
        this.ctx.fill();

        // Хайлайтер под бровями
        if (faceFeatures.leftEyelid && faceFeatures.rightEyelid) {
            [faceFeatures.leftEyelid, faceFeatures.rightEyelid].forEach(eyelid => {
                this.ctx.beginPath();
                this.ctx.ellipse(
                    eyelid.x + eyelid.width / 2,
                    eyelid.y - 5,
                    eyelid.width / 3,
                    8,
                    0, 0, 2 * Math.PI
                );
                this.ctx.fill();
            });
        }

        this.ctx.restore();
    }

    adjustColorAlpha(color, alpha) {
        // Конвертируем hex цвет в rgba с заданной прозрачностью
        const hex = color.replace('#', '');
        const r = parseInt(hex.substr(0, 2), 16);
        const g = parseInt(hex.substr(2, 2), 16);
        const b = parseInt(hex.substr(4, 2), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    downloadImage(filename = 'makeup-preview.png') {
        // Создаем ссылку для скачивания
        const link = document.createElement('a');
        link.download = filename;
        link.href = this.canvas.toDataURL();
        link.click();
    }

    getCurrentTemplate() {
        return this.currentTemplate;
    }
}

// Экспортируем класс
window.MakeupEffects = MakeupEffects;