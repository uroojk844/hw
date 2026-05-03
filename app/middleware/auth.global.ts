import { onAuthStateChanged, type User } from "firebase/auth";
import { auth } from "~/firebase/config";

const PUBLIC = ["/", "/auth/sign-in", "/auth/sign-up"];

function getCurrentUser(): Promise<import("firebase/auth").User | null> {
  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (user: User) => {
      unsubscribe();
      resolve(user);
    });
  });
}

export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return;

  const user = await getCurrentUser();

  // Not logged in + trying to access a protected page → redirect to sign-in
  if (!user && !PUBLIC.includes(to.path)) {
    return navigateTo("/auth/sign-in");
  }

  // Already logged in + going to sign-in → redirect to home
  if (user && to.path === "/auth/sign-in") {
    return navigateTo("/");
  }
});
