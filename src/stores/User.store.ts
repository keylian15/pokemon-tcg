import { defineStore } from "pinia";
import type { IUserPayload } from "../Types/User.type";
import { loginUser, postUser } from "../api/User.api";
import { ref } from "vue";

export const useUserStore = defineStore("user", () => {
  const userId = ref("");
  const token = ref("");
  const message = ref("");
  const success = ref(false);

  const register = async (userPayload: IUserPayload) => {
    try {
      await postUser(userPayload);
      success.value = true;
      message.value = "Registration successful!";
    } catch (e: any) {
      console.log("Error registering user:", e);
      message.value = e.response?.data || "An unexpected error occurred.";
    }
  };

  const login = async (userPayload: IUserPayload) => {
    try {
      const data = await loginUser(userPayload);
      success.value = true;
      message.value = "Login successful!";
      token.value = data.token;
      userId.value = data.userId;
    } catch (e: any) {
      console.log("Error login user:", e);
      message.value = e.response?.data || "An unexpected error occurred.";
    }
  };

  return { userId, token, message, success, register, login };
});
