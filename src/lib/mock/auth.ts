"use client";

import { useState } from "react";
import { MOCK_SELLER_USER } from "./data";
import { useMockStore } from "./store";
import type { User, UserRole } from "./types";

export function useMockAuth() {
  const user = useMockStore((s) => s.user);
  const hasCompletedOnboarding = useMockStore((s) => s.hasCompletedOnboarding);
  const setUser = useMockStore((s) => s.setUser);
  const updateUser = useMockStore((s) => s.updateUser);
  const setRole = useMockStore((s) => s.setRole);
  const completeOnboarding = useMockStore((s) => s.completeOnboarding);
  const [isLoading, setIsLoading] = useState(false);

  async function signInWithGoogle(): Promise<{ isNewUser: boolean; user: User }> {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    const isNewUser = !hasCompletedOnboarding;
    const loggedInUser: User = {
      ...MOCK_SELLER_USER,
      hasCompletedOnboarding,
    };
    setUser(loggedInUser);
    setIsLoading(false);
    return { isNewUser, user: loggedInUser };
  }

  function signOut() {
    setUser(null);
  }

  function selectRole(role: UserRole) {
    setRole(role);
  }

  return {
    user,
    role: user?.role ?? null,
    isAuthenticated: Boolean(user),
    isLoading,
    signInWithGoogle,
    signOut,
    updateUser,
    setRole: selectRole,
    completeOnboarding,
  };
}
