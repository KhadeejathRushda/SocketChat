import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const getMessages = () => api.get("/messages");

export const sendMessage = (data) => api.post("/messages", data);

export default api;