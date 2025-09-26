import React, { useState, useCallback, useEffect, useRef } from 'react';
import { useDropzone } from 'react-dropzone';
import './App.css';
import { loadFaceApiModels, detectFace } from './utils/faceDetection';

function App() {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [faceDetection, setFaceDetection] = useState(null);
  const imageRef = useRef(null);

  useEffect(() => {
    loadFaceApiModels();
  }, []);

  useEffect(() => {
    if (uploadedImage && imageRef.current) {
      const processImage = async () => {
        const detection = await detectFace(imageRef.current);
        setFaceDetection(detection);
      };
      processImage();
    }
  }, [uploadedImage]);

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target.result);
        setFaceDetection(null);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  const makeupTemplates = [
    { id: 1, name: 'Natural Look', color: '#FFB6C1', features: ['light foundation', 'subtle blush', 'nude lips'], nanoLevel: 'Микрочастицы' },
    { id: 2, name: 'Evening Glam', color: '#8B4513', features: ['dramatic eyeshadow', 'bold eyeliner', 'red lips'], nanoLevel: 'Наночастицы' },
    { id: 3, name: 'Bold Red Lips', color: '#FF0000', features: ['natural eyes', 'bright red lips', 'light blush'], nanoLevel: 'Ультра-нано' },
    { id: 4, name: 'Smoky Eyes', color: '#000000', features: ['smoky eyeshadow', 'black eyeliner', 'nude lips'], nanoLevel: 'Квантовый уровень' },
    { id: 5, name: 'Nano Banana Special', color: '#FFD700', features: ['banana essence foundation', 'golden highlights', 'tropical lips'], nanoLevel: 'Банановый нано' },
  ];

  return (
    <div className="App">
      <header className="App-header">
        <h1>Makeup App - Nano Banana Edition</h1>
        <p>Загрузите ваше фото и выберите шаблон макияжа</p>
      </header>
      <main className="App-main">
        <div className="upload-section">
          <div {...getRootProps()} className="dropzone">
            <input {...getInputProps()} />
            {isDragActive ? (
              <p>Перетащите фото сюда...</p>
            ) : (
              <p>Перетащите фото лица сюда или нажмите для выбора</p>
            )}
          </div>
          {uploadedImage && (
            <div className="image-preview">
              <img ref={imageRef} src={uploadedImage} alt="Uploaded face" />
              {faceDetection && (
                <div className="face-detection-info">
                  <p>Лицо обнаружено! Количество ключевых точек: {faceDetection.landmarks ? faceDetection.landmarks.positions.length : 0}</p>
                </div>
              )}
            </div>
          )}
        </div>
        <div className="template-section">
          <h2>Выберите шаблон макияжа</h2>
          <div className="template-grid">
            {makeupTemplates.map((template) => (
              <div
                key={template.id}
                className={`template-card ${selectedTemplate === template.id ? 'selected' : ''}`}
                onClick={() => setSelectedTemplate(template.id)}
                style={{ backgroundColor: template.color }}
              >
                <div className="template-name">{template.name}</div>
                <div className="nano-level">Нано: {template.nanoLevel}</div>
              </div>
            ))}
          </div>
        </div>
        {uploadedImage && selectedTemplate && (
          <div className="preview-section">
            <h2>Предварительный просмотр с макияжем</h2>
            <div className="preview-container">
              <img src={uploadedImage} alt="Preview with makeup" />
              <div className="makeup-overlay">
                <h3>{makeupTemplates.find(t => t.id === selectedTemplate)?.name}</h3>
                <ul>
                  {makeupTemplates.find(t => t.id === selectedTemplate)?.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="nano-tech-info">
              <p>Используя нано-технологии для точного нанесения макияжа!</p>
              <p>Уровень нано: {makeupTemplates.find(t => t.id === selectedTemplate)?.nanoLevel}</p>
              <button className="save-button" onClick={() => alert('Результат сохранен! Готово для визажиста.')}>
                Сохранить результат
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
