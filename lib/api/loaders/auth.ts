import { LoginDto, RegisterDto } from "@/types/auth";
import { useAuthStore } from "@/zustand/auth-store";
import { apiClient } from "../client";

export async function createAccount(data: RegisterDto) {
  const store = useAuthStore.getState();

  try {
    store.setLoading(true);
    store.clearError();

    const response = await apiClient.post("/auth/register", data);

    const { accessToken, refreshToken } = response.data;

    store.setTokens(accessToken, refreshToken);

    return response.data;
  } catch (error) {
    const errorMessage =
      (error as any)?.response?.data?.message || "Registration failed";
    store.setError(errorMessage);

    throw error;
  } finally {
    store.setLoading(false);
  }
}

export async function login(data: LoginDto) {
  const store = useAuthStore.getState();

  try {
    store.setLoading(true);
    store.clearError();

    const response = await apiClient.post("/auth/login", data);

    const { accessToken, refreshToken } = response.data;

    store.setTokens(accessToken, refreshToken);

    return response.data;
  } catch (error) {
    const errorMessage =
      (error as any)?.response?.data?.message || "Login failed";
    store.setError(errorMessage);

    throw error;
  } finally {
    store.setLoading(false);
  }
}

export async function logout() {
  const store = useAuthStore.getState();

  try {
    store.setLoading(true);
    store.clearError();

    await apiClient.post("/auth/logout", {
      refreshToken: store.getRefreshToken(),
    });

    store.clearTokens();
  } catch (error) {
    const errorMessage =
      (error as any)?.response?.data?.message || "Logout failed";
    store.setError(errorMessage);

    throw error;
  } finally {
    store.setLoading(false);
    store.clearAuth();
  }
}

export async function refreshToken() {
  const store = useAuthStore.getState();

  try {
    store.setLoading(true);
    store.clearError();

    const response = await apiClient.post("/auth/refresh", {
      refreshToken: store.getRefreshToken(),
    });

    const { accessToken, refreshToken } = response.data;

    store.setTokens(accessToken, refreshToken);

    return response.data;
  } catch (error) {
    const errorMessage =
      (error as any)?.response?.data?.message || "Token refresh failed";
    store.setError(errorMessage);
    store.clearTokens();

    throw error;
  } finally {
    store.setLoading(false);
  }
}

export async function getCurrentUser() {
  const store = useAuthStore.getState();

  try {
    store.setLoading(true);
    store.clearError();

    const response = await apiClient.get("/users/me");
    store.setUser(response.data);
    return response.data;
  } catch (error) {
    const errorMessage =
      (error as any)?.response?.data?.message || "Fetching user failed";
    store.setError(errorMessage);

    throw error;
  } finally {
    store.setLoading(false);
  }
}
