import { useState } from "react";
import { uploadFiles } from "../api/api";

export default function Sidebar({ userId }) {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    const selected = Array.from(e.target.files);

    setFiles((prev) => {
      const merged = [...prev];

      selected.forEach((file) => {
        const exists = merged.some(
          (f) =>
            f.name === file.name &&
            f.size === file.size &&
            f.lastModified === file.lastModified
        );
        if (!exists) merged.push(file);
      });

      return merged;
    });

    e.target.value = "";
  };

  const handleUpload = async () => {
    if (files.length === 0) return;

    setUploading(true);
    try {
      await uploadFiles(files, userId);
      alert("Files uploaded successfully");
    } catch {
      alert("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div style={{ padding: "20px", width: "260px" }}>
      <h3 style={{ marginBottom: "4px" }}>📁 Upload PDFs</h3>
      {/* <p style={{ fontSize: "13px", color: "#666", marginBottom: "16px" }}>
        Upload PDF files
      </p> */}
      <br />
      {/* Upload Card */}
      <div
        style={{
          border: "2px dashed #ccc",
          borderRadius: "10px",
          padding: "20px",
          textAlign: "center",
          marginBottom: "16px",
          background: "#fafafa",
        }}
      >
        <p style={{ fontSize: "14px", marginBottom: "6px" }}>
          Drag and drop files here
        </p>
        <p style={{ fontSize: "12px", color: "#888" }}>
          Limit 200MB per file • PDF
        </p>

        <label
          htmlFor="file-input"
          style={{
            display: "inline-block",
            marginTop: "12px",
            padding: "6px 14px",
            border: "1px solid #aaa",
            borderRadius: "6px",
            cursor: "pointer",
            background: "#fff",
          }}
        >
          Browse files
        </label>

        <input
          id="file-input"
          type="file"
          multiple
          onChange={handleFileChange}
          style={{ display: "none" }}
        />
      </div>

      {/* Selected files */}
      {files.length > 0 && (
        <ul style={{ fontSize: "13px", marginBottom: "12px" }}>
          {files.map((file) => (
            <li key={`${file.name}-${file.lastModified}`}>
              • {file.name}
            </li>
          ))}
        </ul>
      )}

      {/* Process button */}
      <button
        onClick={handleUpload}
        disabled={uploading}
        style={{
          width: "100%",
          padding: "8px",
          borderRadius: "8px",
          border: "1px solid #aaa",
          cursor: uploading ? "not-allowed" : "pointer",
          background: uploading ? "#eee" : "#fff",
        }}
      >
        {uploading ? "Processing..." : "🚀 Process Files"}
      </button>
    </div>
  );
}
