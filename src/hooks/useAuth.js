import { useState } from "react";

/**
 * Manages authentication state.
 * In a real app this would call an API and handle tokens/sessions.
 */
export function useAuth() {
  const [user, setUser] = useState(null);

  /**
   * Simulate login.
   * @param {{ name: string, email: string }} userData
   */
  function login(userData) {
    setUser(userData);
  }

  function logout() {
    setUser(null);
  }

  return { user, login, logout, isAuthenticated: !!user };
}
