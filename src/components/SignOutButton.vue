<template>
  <button
    v-if="isAuthenticated"
    class="bg-slate-200 dark:bg-slate-800 text-dark dark:text-light rounded-md px-2 py-1"
    @click="handleSignOut"
    :disabled="isLoading"
  >
    {{ isLoading ? "Signing out..." : "Sign out" }}
  </button>
</template>

<script setup lang="ts">
import { useAuth, useConvexAuth } from "../composables/useAuth";

/**
 * SignOutButton component - Vue.js equivalent of React SignOutButton
 * Displays sign out button when user is authenticated
 */

const { isAuthenticated } = useConvexAuth();
const { signOut, isLoading } = useAuth();

/**
 * Handle sign out action
 */
const handleSignOut = async () => {
  try {
    await signOut();
  } catch (err) {
    console.error("Sign out failed:", err);
  }
};
</script>
