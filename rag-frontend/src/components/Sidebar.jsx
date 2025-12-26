import { useState } from "react";
import { uploadFiles } from "../api/api";

export default function Sidebar() {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files)); // ✅ MULTIPLE FILES
  };

  const handleUpload = async () => {
    if (files.length === 0) return;

    setUploading(true);
    try {
      await uploadFiles(files);
      alert("Files uploaded successfully");
    } catch (err) {
      alert("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <h4>Documents</h4>

      <input
      id="input-button"
        type="file"
        multiple
        onChange={handleFileChange}
      />

      <button id="upload-button" onClick={handleUpload} disabled={uploading}>
        {uploading ? "Uploading..." : "Upload"}
      </button>
    </div>
  );
}
