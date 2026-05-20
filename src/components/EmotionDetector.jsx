import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";

const EmotionDetector = () => {

  const videoRef = useRef(null);

  const [emotion, setEmotion] = useState(
    "Loading AI models..."
  );

  const streamRef = useRef(null);

 useEffect(() => {

  let detectionInterval;

  const initialize = async () => {

    await loadModels();

    await startVideo();

    detectionInterval = detectEmotion();
  };

  initialize();

  const handleVisibilityChange = async () => {

    if (document.hidden) {

      stopCamera();

    } else {

      await startVideo();
    }
  };

  document.addEventListener(
    "visibilitychange",
    handleVisibilityChange
  );

  return () => {

    document.removeEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    stopCamera();

    if (detectionInterval) {
      clearInterval(detectionInterval);
    }
  };

}, []); 

  const startVideo = async () => {

    try {

      const stream =
        await navigator.mediaDevices.getUserMedia({
          video: true,
        });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }

    } catch (err) {

      console.error("Camera Error:", err);

      setEmotion("Camera access denied");
    }
  };

  const stopCamera = () => {

    if (streamRef.current) {

      streamRef.current
        .getTracks()
        .forEach((track) => track.stop());

      streamRef.current = null;
    }
  };

  const loadModels = async () => {

    try {

      const MODEL_URL = "/models";

      await faceapi.nets.tinyFaceDetector.loadFromUri(
        MODEL_URL
      );

      await faceapi.nets.faceExpressionNet.loadFromUri(
        MODEL_URL
      );

      setEmotion("Models Loaded");

      await startVideo();

      detectEmotion();

    } catch (error) {

      console.error(error);

      setEmotion("Model loading failed");
    }
  };

  const detectEmotion = () => {

  return setInterval(async () => {

      if (
        !videoRef.current ||
        document.hidden
      )
        return;

      const detections = await faceapi
        .detectSingleFace(
          videoRef.current,
          new faceapi.TinyFaceDetectorOptions()
        )
        .withFaceExpressions();

      if (
        detections &&
        detections.expressions
      ) {

        const expressions =
          detections.expressions;

        const maxValue = Math.max(
          ...Object.values(expressions)
        );

        const detectedEmotion =
          Object.keys(expressions).find(
            (item) =>
              expressions[item] === maxValue
          );

        setEmotion(detectedEmotion);
      }

    }, 1000);
  };

  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "20px",
        marginTop: "20px",
        boxShadow:
          "0 4px 15px rgba(0,0,0,0.08)",
      }}
    >
      <h2
        style={{
          color: "#ff4fa3",
          marginBottom: "15px",
        }}
      >
        Live Emotion Detection
      </h2>

      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        width="320"
        height="240"
        style={{
          borderRadius: "15px",
          width: "100%",
          maxWidth: "320px",
          background: "#f5f5f5",
        }}
      />

      <h3
        style={{
          marginTop: "15px",
          color: "#333",
        }}
      >
        Current Emotion:
        <span
          style={{
            color: "#ff4fa3",
            marginLeft: "10px",
            textTransform: "capitalize",
          }}
        >
          {emotion}
        </span>
      </h3>
    </div>
  );
};

export default EmotionDetector;