import axiosInstance from "../api/axios";

export const signupUser = async (data: {
  name: string;
  email: string;
  password: string;
  age: number;
}) => {
  const response = await axiosInstance.post("/auth/signup", data);
  return response.data;
};

export const signinUser = async (data: { email: string; password: string }) => {
  const response = await axiosInstance.post("/auth/signin", data);
  return response.data;
};
