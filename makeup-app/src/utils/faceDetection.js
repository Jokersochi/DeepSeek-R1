import * as faceapi from 'face-api.js';

export const loadFaceApiModels = async () => {
  try {
    await Promise.all([
      faceapi.nets.tinyFaceDetector.loadFromUri('/models'),
      faceapi.nets.faceLandmark68Net.loadFromUri('/models'),
      faceapi.nets.faceRecognitionNet.loadFromUri('/models'),
    ]);
    console.log('Face API models loaded successfully');
  } catch (error) {
    console.error('Error loading Face API models:', error);
  }
};

export const detectFace = async (imageElement) => {
  if (!imageElement) return null;

  try {
    const detection = await faceapi.detectSingleFace(imageElement, new faceapi.TinyFaceDetectorOptions())
      .withFaceLandmarks()
      .withFaceDescriptor();

    return detection;
  } catch (error) {
    console.error('Error detecting face:', error);
    return null;
  }
};