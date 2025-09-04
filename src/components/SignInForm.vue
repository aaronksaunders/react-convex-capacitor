<template>
  <div class="flex flex-col gap-8 w-96 mx-auto">
    <p>Log in to see the numbers</p>
    <form @submit.prevent="handleSubmit" class="flex flex-col gap-2">
      <input
        v-model="form.email"
        class="bg-light dark:bg-dark text-dark dark:text-light rounded-md p-2 border-2 border-slate-200 dark:border-slate-800"
        type="email"
        name="email"
        placeholder="Email"
        required
      />
      <input
        v-model="form.password"
        class="bg-light dark:bg-dark text-dark dark:text-light rounded-md p-2 border-2 border-slate-200 dark:border-slate-800"
        type="password"
        name="password"
        placeholder="Password"
        required
      />
      <button
        class="bg-dark dark:bg-light text-light dark:text-dark rounded-md"
        type="submit"
        :disabled="isLoading"
      >
        {{
          isLoading ? "Loading..." : flow === "signIn" ? "Sign in" : "Sign up"
        }}
      </button>
      <div class="flex flex-row gap-2">
        <span>
          {{
            flow === "signIn"
              ? "Don't have an account?"
              : "Already have an account?"
          }}
        </span>
        <span
          class="text-dark dark:text-light underline hover:no-underline cursor-pointer"
          @click="toggleFlow"
        >
          {{ flow === "signIn" ? "Sign up instead" : "Sign in instead" }}
        </span>
      </div>
      <div
        v-if="error"
        class="bg-red-500/20 border-2 border-red-500/50 rounded-md p-2"
      >
        <p class="text-dark dark:text-light font-mono text-xs">
          Error signing in: {{ error }}
        </p>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";
import { useAuth } from "../composables/useAuth";

/**
 * SignInForm component - Vue.js equivalent of React SignInForm
 * Handles user authentication with email/password
 */

const { signIn, isLoading, error } = useAuth();

const flow = ref<"signIn" | "signUp">("signIn");

const form = reactive({
  email: "",
  password: "",
});

/**
 * Toggle between sign in and sign up flows
 */
const toggleFlow = () => {
  flow.value = flow.value === "signIn" ? "signUp" : "signIn";
};

/**
 * Handle form submission
 */
const handleSubmit = async () => {
  try {
    await signIn(form.email, form.password, flow.value);
    // Reset form on success
    form.email = "";
    form.password = "";
  } catch (err) {
    // Error is handled by the composable
    console.error("Sign in failed:", err);
  }
};
</script>
