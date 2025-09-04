import { ref, computed } from "vue";
import { ConvexClient } from "convex/browser";
import { api } from "../../convex/_generated/api";

/**
 * Vue.js composable that replicates @convex-dev/auth/react useAuthActions functionality
 * Provides authentication actions and state management for Vue.js applications
 */
export function useAuth() {
  const convex = new ConvexClient(import.meta.env.VITE_CONVEX_URL);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  /**
   * Sign in with password provider
   * @param email - User's email address
   * @param password - User's password
   * @param flow - Either 'signIn' or 'signUp'
   */
  const signIn = async (
    email: string,
    password: string,
    flow: "signIn" | "signUp" = "signIn",
  ) => {
    isLoading.value = true;
    error.value = null;

    try {
      const formData = new FormData();
      formData.set("email", email);
      formData.set("password", password);
      formData.set("flow", flow);

      // Call the Convex auth mutation
      await convex.mutation(api.auth.signIn, {
        provider: "password",
        formData: Object.fromEntries(formData.entries()),
      });
    } catch (err) {
      error.value =
        err instanceof Error ? err.message : "Authentication failed";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * Sign out the current user
   */
  const signOut = async () => {
    isLoading.value = true;
    error.value = null;

    try {
      await convex.mutation(api.auth.signOut, {});
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Sign out failed";
      throw err;
    } finally {
      isLoading.value = false;
    }
  };

  /**
   * Get current authentication state
   * Note: This is a simplified implementation. You'll need to track auth state manually
   */
  const isAuthenticated = ref(false);
  const user = ref(null);

  return {
    // State
    isLoading: readonly(isLoading),
    error: readonly(error),
    isAuthenticated,
    user,

    // Actions
    signIn,
    signOut,
  };
}

/**
 * Composable for authentication state only (similar to useConvexAuth)
 */
export function useConvexAuth() {
  const convex = useConvex();

  return {
    isAuthenticated: computed(() => convex.auth.isAuthenticated),
    isLoading: computed(() => convex.auth.isLoading),
    user: computed(() => convex.auth.user),
  };
}
