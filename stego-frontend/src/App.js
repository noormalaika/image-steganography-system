import React, { useState } from "react";
import axios from "axios";

export default function App() {
  const [cover, setCover] = useState(null);
  const [secret, setSecret] = useState(null);
  const [stego, setStego] = useState(null);

  const [coverPreview, setCoverPreview] = useState(null);
  const [secretPreview, setSecretPreview] = useState(null);
  const [stegoPreview, setStegoPreview] = useState(null);
  const [extractPreview, setExtractPreview] = useState(null);

  const API = "http://127.0.0.1:5000";

  // ---------- Actions ----------
  const handleHide = async () => {
    if (!cover || !secret) return alert("Select both images");

    const formData = new FormData();
    formData.append("cover", cover);
    formData.append("secret", secret);

    const res = await axios.post(`${API}/hide`, formData, {
      responseType: "blob",
    });

    setStegoPreview(URL.createObjectURL(res.data));
  };

  const handleExtract = async () => {
    if (!stego) return alert("Select stego image");

    const formData = new FormData();
    formData.append("stego", stego);

    const res = await axios.post(`${API}/extract`, formData, {
      responseType: "blob",
    });

    setExtractPreview(URL.createObjectURL(res.data));
  };

  // ---------- Styles ----------
  const page = {
    minHeight: "100vh",
    background: "linear-gradient(180deg,#1a1a1a,#0f0f0f)",
    color: "#e6e6e6",
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
    padding: "40px 20px",
  };

  const container = {
    maxWidth: "1100px",
    margin: "0 auto",
  };

  const title = {
    textAlign: "center",
    fontSize: "28px",
    fontWeight: "600",
    letterSpacing: "0.5px",
    marginBottom: "40px",
  };

  const card = {
    background: "#1f1f1f",
    borderRadius: "16px",
    padding: "24px",
    marginBottom: "28px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.35)",
  };

  const sectionTitle = {
    fontSize: "18px",
    fontWeight: "600",
    marginBottom: "18px",
    color: "#ffffff",
  };

  const grid = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "22px",
    alignItems: "start",
  };

  const panel = {
    background: "#2a2a2a",
    borderRadius: "14px",
    padding: "14px",
    textAlign: "center",
  };

  const imgBox = {
    width: "100%",
    aspectRatio: "1 / 1",
    background: "#151515",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    marginBottom: "10px",
  };

  const img = {
    maxWidth: "100%",
    maxHeight: "100%",
    objectFit: "contain",
  };

  const label = {
    fontSize: "13px",
    color: "#bdbdbd",
    marginBottom: "8px",
  };

  const input = {
    width: "100%",
    fontSize: "12px",
    color: "#bdbdbd",
  };

  const button = {
    marginTop: "18px",
    padding: "10px 18px",
    borderRadius: "10px",
    border: "1px solid #3a3a3a",
    background: "#2f2f2f",
    color: "#fff",
    cursor: "pointer",
    fontSize: "14px",
  };

  const download = {
    fontSize: "12px",
    color: "#9ecbff",
    textDecoration: "none",
  };

  // ---------- UI ----------
  return (
    <div style={page}>
      <div style={container}>
        <div style={title}>Image Steganography Studio</div>

        {/* ---------- HIDE ---------- */}
        <div style={card}>
          <div style={sectionTitle}>Hide Secret Image</div>

          <div style={grid}>
            {/* Cover */}
            <div style={panel}>
              <div style={label}>Cover Image</div>
              <div style={imgBox}>
                {coverPreview && <img src={coverPreview} alt="" style={img} />}
              </div>
              <input
                type="file"
                accept="image/*"
                style={input}
                onChange={(e) => {
                  const file = e.target.files[0];
                  setCover(file);
                  setCoverPreview(URL.createObjectURL(file));
                }}
              />
            </div>

            {/* Secret */}
            <div style={panel}>
              <div style={label}>Secret Image</div>
              <div style={imgBox}>
                {secretPreview && <img src={secretPreview} alt="" style={img} />}
              </div>
              <input
                type="file"
                accept="image/*"
                style={input}
                onChange={(e) => {
                  const file = e.target.files[0];
                  setSecret(file);
                  setSecretPreview(URL.createObjectURL(file));
                }}
              />
            </div>

            {/* Stego Result */}
            <div style={panel}>
              <div style={label}>Stego Output</div>
              <div style={imgBox}>
                {stegoPreview && <img src={stegoPreview} alt="" style={img} />}
              </div>
              {stegoPreview && (
                <a href={stegoPreview} download="stego.png" style={download}>
                  Download image
                </a>
              )}
            </div>
          </div>

          <button style={button} onClick={handleHide}>
            Hide Image
          </button>
        </div>

        {/* ---------- EXTRACT ---------- */}
        <div style={card}>
          <div style={sectionTitle}>Extract Hidden Image</div>

          <div style={grid}>
            {/* Stego Input */}
            <div style={panel}>
              <div style={label}>Stego Image</div>
              <div style={imgBox}>
                {stegoPreview && <img src={stegoPreview} alt="" style={img} />}
              </div>
              <input
                type="file"
                accept="image/*"
                style={input}
                onChange={(e) => {
                  const file = e.target.files[0];
                  setStego(file);
                  setStegoPreview(URL.createObjectURL(file));
                }}
              />
            </div>

            {/* Extracted */}
            <div style={panel}>
              <div style={label}>Extracted Secret</div>
              <div style={imgBox}>
                {extractPreview && <img src={extractPreview} alt="" style={img} />}
              </div>
              {extractPreview && (
                <a href={extractPreview} download="extracted.png" style={download}>
                  Download image
                </a>
              )}
            </div>
          </div>

          <button style={button} onClick={handleExtract}>
            Extract Image
          </button>
        </div>
      </div>
    </div>
  );
}