import axios from 'axios';

const api = axios.create({
  baseURL: "https://honey-store-backend.vercel.app/api/", // production API (Vercel serverless)
  headers: {
    "Content-Type": "application/json",
  },
  
})
export default api;
