// Модуль для детекции лица и ключевых точек

class FaceDetection {
    constructor() {
        this.isLoaded = false;
        this.detections = null;
        this.landmarks = null;
    }

    async loadModels() {
        try {
            // Загружаем модели face-api.js
            await faceapi.nets.tinyFaceDetector.loadFromUri('/assets/models');
            await faceapi.nets.faceLandmark68Net.loadFromUri('/assets/models');
            await faceapi.nets.faceRecognitionNet.loadFromUri('/assets/models');
            this.isLoaded = true;
            console.log('Face detection models loaded successfully');
        } catch (error) {
            console.warn('Could not load face detection models, using fallback detection');
            this.isLoaded = false;
        }
    }

    async detectFace(imageElement) {
        if (!this.isLoaded) {
            // Fallback: используем простую детекцию по пропорциям лица
            return this.fallbackFaceDetection(imageElement);
        }

        try {
            const detections = await faceapi
                .detectAllFaces(imageElement, new faceapi.TinyFaceDetectorOptions())
                .withFaceLandmarks()
                .withFaceDescriptors();

            if (detections.length > 0) {
                this.detections = detections[0];
                this.landmarks = detections[0].landmarks;
                return this.extractFaceFeatures();
            } else {
                return this.fallbackFaceDetection(imageElement);
            }
        } catch (error) {
            console.warn('Face detection failed, using fallback');
            return this.fallbackFaceDetection(imageElement);
        }
    }

    fallbackFaceDetection(imageElement) {
        // Простая детекция на основе пропорций лица
        const width = imageElement.width || imageElement.naturalWidth;
        const height = imageElement.height || imageElement.naturalHeight;
        
        // Предполагаем стандартные пропорции лица
        const faceWidth = width * 0.6;
        const faceHeight = height * 0.8;
        const faceX = (width - faceWidth) / 2;
        const faceY = height * 0.1;

        return {
            // Основные области лица
            face: { x: faceX, y: faceY, width: faceWidth, height: faceHeight },
            
            // Глаза (примерные позиции)
            leftEye: {
                x: faceX + faceWidth * 0.25,
                y: faceY + faceHeight * 0.35,
                width: faceWidth * 0.15,
                height: faceHeight * 0.08
            },
            rightEye: {
                x: faceX + faceWidth * 0.6,
                y: faceY + faceHeight * 0.35,
                width: faceWidth * 0.15,
                height: faceHeight * 0.08
            },
            
            // Губы
            lips: {
                x: faceX + faceWidth * 0.3,
                y: faceY + faceHeight * 0.7,
                width: faceWidth * 0.4,
                height: faceHeight * 0.12
            },
            
            // Щеки
            leftCheek: {
                x: faceX + faceWidth * 0.1,
                y: faceY + faceHeight * 0.5,
                width: faceWidth * 0.25,
                height: faceHeight * 0.2
            },
            rightCheek: {
                x: faceX + faceWidth * 0.65,
                y: faceY + faceHeight * 0.5,
                width: faceWidth * 0.25,
                height: faceHeight * 0.2
            },
            
            // Веки для теней
            leftEyelid: {
                x: faceX + faceWidth * 0.2,
                y: faceY + faceHeight * 0.25,
                width: faceWidth * 0.2,
                height: faceHeight * 0.15
            },
            rightEyelid: {
                x: faceX + faceWidth * 0.6,
                y: faceY + faceHeight * 0.25,
                width: faceWidth * 0.2,
                height: faceHeight * 0.15
            }
        };
    }

    extractFaceFeatures() {
        if (!this.landmarks) {
            return null;
        }

        const points = this.landmarks.positions;
        
        // Извлекаем ключевые области на основе landmark точек
        const leftEye = this.getEyeRegion(points.slice(36, 42));
        const rightEye = this.getEyeRegion(points.slice(42, 48));
        const lips = this.getLipsRegion(points.slice(48, 68));
        const face = this.getFaceRegion(points);

        return {
            face,
            leftEye,
            rightEye,
            lips,
            leftCheek: this.getCheekRegion(points, 'left'),
            rightCheek: this.getCheekRegion(points, 'right'),
            leftEyelid: this.getEyelidRegion(points, 'left'),
            rightEyelid: this.getEyelidRegion(points, 'right')
        };
    }

    getEyeRegion(eyePoints) {
        const xs = eyePoints.map(p => p.x);
        const ys = eyePoints.map(p => p.y);
        return {
            x: Math.min(...xs) - 5,
            y: Math.min(...ys) - 5,
            width: Math.max(...xs) - Math.min(...xs) + 10,
            height: Math.max(...ys) - Math.min(...ys) + 10
        };
    }

    getLipsRegion(lipPoints) {
        const xs = lipPoints.map(p => p.x);
        const ys = lipPoints.map(p => p.y);
        return {
            x: Math.min(...xs) - 3,
            y: Math.min(...ys) - 3,
            width: Math.max(...xs) - Math.min(...xs) + 6,
            height: Math.max(...ys) - Math.min(...ys) + 6
        };
    }

    getFaceRegion(points) {
        const xs = points.map(p => p.x);
        const ys = points.map(p => p.y);
        return {
            x: Math.min(...xs),
            y: Math.min(...ys),
            width: Math.max(...xs) - Math.min(...xs),
            height: Math.max(...ys) - Math.min(...ys)
        };
    }

    getCheekRegion(points, side) {
        // Примерное расположение щек на основе контура лица
        const faceWidth = Math.max(...points.map(p => p.x)) - Math.min(...points.map(p => p.x));
        const faceHeight = Math.max(...points.map(p => p.y)) - Math.min(...points.map(p => p.y));
        const faceX = Math.min(...points.map(p => p.x));
        const faceY = Math.min(...points.map(p => p.y));

        if (side === 'left') {
            return {
                x: faceX + faceWidth * 0.1,
                y: faceY + faceHeight * 0.4,
                width: faceWidth * 0.25,
                height: faceHeight * 0.3
            };
        } else {
            return {
                x: faceX + faceWidth * 0.65,
                y: faceY + faceHeight * 0.4,
                width: faceWidth * 0.25,
                height: faceHeight * 0.3
            };
        }
    }

    getEyelidRegion(points, side) {
        // Область для теней на веках
        const eyePoints = side === 'left' ? points.slice(36, 42) : points.slice(42, 48);
        const xs = eyePoints.map(p => p.x);
        const ys = eyePoints.map(p => p.y);
        
        return {
            x: Math.min(...xs) - 8,
            y: Math.min(...ys) - 15,
            width: Math.max(...xs) - Math.min(...xs) + 16,
            height: 20
        };
    }
}

// Экспортируем класс
window.FaceDetection = FaceDetection;