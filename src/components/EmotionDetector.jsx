import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import * as faceapi from "face-api.js";

const EmotionDetector = () => {

  const videoRef = useRef();

  const [emotion, setEmotion] =
    useState("Loading AI models...");

  const [distraction, setDistraction] =
    useState("Focused");

  const [faceVisible, setFaceVisible] =
    useState(true);

  const intervalRef = useRef(null);

  useEffect(() => {

    startVideo();
    loadModels();

    const handleVisibility = () => {

      if (document.hidden) {
        stopCamera();
      } else {
        startVideo();
      }
    };

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );

    return () => {

      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );

      stopCamera();

      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };

  }, []);

  const startVideo = () => {

    navigator.mediaDevices
      .getUserMedia({ video: true })

      .then((stream) => {

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      })

      .catch((err) => {

        console.error(
          "Camera Error:",
          err
        );

        setEmotion(
          "Camera access denied"
        );
      });
  };

  const stopCamera = () => {

    if (
      videoRef.current &&
      videoRef.current.srcObject
    ) {

      const tracks =
        videoRef.current.srcObject.getTracks();

      tracks.forEach((track) =>
        track.stop()
      );
    }
  };

  const loadModels = async () => {

    const MODEL_URL = "/models";

    await faceapi.nets
      .tinyFaceDetector
      .loadFromUri(MODEL_URL);

    await faceapi.nets
      .faceExpressionNet
      .loadFromUri(MODEL_URL);

    setEmotion("Models Loaded");

    detectEmotion();
  };

  const detectEmotion = () => {

    intervalRef.current = setInterval(
      async () => {

        if (!videoRef.current) return;

        const detections =
          await faceapi
            .detectSingleFace(
              videoRef.current,
              new faceapi.TinyFaceDetectorOptions()
            )
            .withFaceExpressions();

        if (
          detections &&
          detections.expressions
        ) {

          setFaceVisible(true);

          const expressions =
            detections.expressions;

          const maxValue =
            Math.max(
              ...Object.values(expressions)
            );

          const detectedEmotion =
            Object.keys(expressions).find(
              (item) =>
                expressions[item] ===
                maxValue
            );

          setEmotion(detectedEmotion);

          if (
            detectedEmotion === "sad" ||
            detectedEmotion === "angry" ||
            detectedEmotion === "fearful"
          ) {

            setDistraction(
              "Possible Distraction Detected"
            );

          } else {

            setDistraction("Focused");
          }

        } else {

          setFaceVisible(false);

          setDistraction(
            "No Face Detected"
          );
        }

      },
      1500
    );
  };

  return (
    <div
      style={{
        background: "white",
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
        AI Attention Monitoring
      </h2>

      <video
        ref={videoRef}
        autoPlay
        muted
        width="320"
        height="240"
        style={{
          borderRadius: "15px",
          width: "100%",
          maxWidth: "320px",
          border:
            faceVisible
              ? "3px solid #4ade80"
              : "3px solid #ef4444",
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

      <div
        style={{
          marginTop: "15px",
          padding: "12px",
          borderRadius: "12px",
          background:
            distraction === "Focused"
              ? "#dcfce7"
              : "#fee2e2",
          color:
            distraction === "Focused"
              ? "#166534"
              : "#991b1b",
          fontWeight: "600",
        }}
      >
        {distraction}
      </div>
    </div>
  );
};

export default EmotionDetector;