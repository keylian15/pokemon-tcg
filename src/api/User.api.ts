// src/apis/User.api.ts
import axios from "axios";
import type { IUserPayload } from "../Types/User.type";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const postUser = async (userPayload: IUserPayload) => {
  const response: any = await api.post("/users", userPayload);
  // console.log("log postUser: ", response.data);
  return response.data;
};

export const loginUser = async (userPayload: IUserPayload) => {
  const response: any = await api.post("/users/login", userPayload);
  // console.log("log loginUser :", response.data);
  return response.data;
};
