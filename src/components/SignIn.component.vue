<script setup>
import { ref } from "vue";
import { useUserStore } from "../stores/User.store.ts";
import { useRouter } from "vue-router";
import { storeToRefs } from "pinia";

const email = ref("");
const password = ref("");
const errorMessageSignin = ref("");
const successMessageSignup = ref("");

const userStore = useUserStore();
const { success, message, token, userId } = storeToRefs(userStore);
const router = useRouter();

const isValidGmail = (email) => {
  return /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email);
};

const handleLogin = async () => {
  errorMessageSignin.value = "";

  if (!isValidGmail(email.value)) {
    errorMessageSignin.value = "Only Gmail addresses are allowed.";
    return;
  }

  await userStore.login({
    email: email.value,
    password: password.value,
  });

  if (!success.value) {
    errorMessageSignin.value = message.value;
    return;
  }

  // Connexion:
  localStorage.setItem("Token", token.value);
  localStorage.setItem("userId", userId.value);
  await router.push("/deck-builder");
};
</script>

<template>
  <n-form>
    <n-form-item-row label="Email">
      <n-input v-model:value="email" />
    </n-form-item-row>
    <n-form-item-row label="Password">
      <n-input type="password" v-model:value="password" />
    </n-form-item-row>
  </n-form>
  <n-button type="primary" block secondary strong @click="handleLogin">
    Sign In
  </n-button>
  <n-text type="error" v-if="errorMessageSignin">
    {{ errorMessageSignin }}
  </n-text>
  <n-text type="success" v-if="successMessageSignup">
    {{ successMessageSignup }}
  </n-text>
</template>
