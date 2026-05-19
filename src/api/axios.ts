import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://10.58.158.243:5000/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;
