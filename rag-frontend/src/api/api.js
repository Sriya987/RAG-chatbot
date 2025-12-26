import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

export const uploadFiles = (files,userId) => {
  const formData = new FormData();
  formData.append("user_id", userId);
  files.forEach((file) => {
    formData.append("files", file); // must match FastAPI
  });
 
  return api.post("/upload/", formData);
}
export const sendChat = (question, userId) => {
  return api.post("/chat/", {
    question: question,
    user_id: userId,   // 🔥 REQUIRED
  });
};

