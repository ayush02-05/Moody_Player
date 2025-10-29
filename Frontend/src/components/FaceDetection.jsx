import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import "./FaceDetection.css";
import axios from "axios";

export default function FaceDetection({ setsong }) {
  const videoRef = useRef();
  const canvasRef = useRef();
  const [isModelLoaded, setIsModelLoaded] = useState(false);

  // ✅ Load Face API models
  const loadModels = async () => {
    const MODEL_URL = "/models";
    await Promise.all([
      faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
      faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
      faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
      faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL), // 👈 added for emotion detection
    ]);
    setIsModelLoaded(true);
    startVideo();
  };

  // ✅ Start webcam stream
  const startVideo = () => {
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        videoRef.current.srcObject = stream;
      })
      .catch((err) => console.error("Error starting video:", err));
  };

  // ✅ Run face + emotion detection
  const handleVideoPlay = async () => {
    const video = videoRef.current;

    if (!video) return;

    const detections = await faceapi
      .detectAllFaces(video, new faceapi.TinyFaceDetectorOptions())
      .withFaceExpressions();

    if (detections.length === 0) {
      console.log("No face detected");
      return;
    }

    // Get top expression for the first face detected
    const expressions = detections[0].expressions;
    let topExpression = "";
    let maxValue = 0;

    for (const [expression, value] of Object.entries(expressions)) {
      if (value > maxValue) {
        maxValue = value;
        topExpression = expression;
      }
    }

    console.log("Mood:", topExpression);

    axios
      .get(`http://localhost:3000/songs?mood=${topExpression}`)
      .then((response) => {
        setsong(response.data.songs);
      });
  };

  useEffect(() => {
    loadModels();
  }, []);

  return (
    <div className="Moody-area">
      <h2 className="">Mood Detection App 😎</h2>

      {!isModelLoaded ? (
        <p>Loading Face & Emotion Models...</p>
      ) : (
        <div className="Mood">
          <video
            className="video"
            ref={videoRef}
            autoPlay
            muted
            width="720"
            height="560"
          />
        </div>
      )}

      <button onClick={handleVideoPlay}>Detect Emotion</button>
    </div>
  );
}
