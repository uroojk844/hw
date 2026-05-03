import { onAuthStateChanged, signOut, type User } from "firebase/auth";
import { auth } from "~/firebase/config";

export interface ICachedUser {
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
  uid: string;
}

const firebaseUser = ref<User | null>(null);

function getUserCookie() {
  return useCookie<ICachedUser | null>("hw-user", {
    maxAge: 60 * 60 * 24 * 7,
    default: () => null,
  });
}

function syncCookie(user: User | null) {
  const cookie = getUserCookie();
  if (user) {
    cookie.value = {
      displayName: user.displayName,
      email: user.email,
      photoURL: user.photoURL,
      uid: user.uid,
    };
  } else {
    cookie.value = null;
  }
}

/** Call this in your app.vue or a plugin to start listening */
export function useAuthState() {
  const cookie = getUserCookie();

  if (import.meta.client) {
    onAuthStateChanged(auth, (user: User) => {
      firebaseUser.value = user;
      syncCookie(user);
    });
  }

  /** Instant user info — cookie on first render, Firebase after resolve */
  const getUser = computed<ICachedUser | null>(() => {
    if (firebaseUser.value) {
      return {
        displayName: firebaseUser.value.displayName,
        email: firebaseUser.value.email,
        photoURL: firebaseUser.value.photoURL,
        uid: firebaseUser.value.uid,
      };
    }
    return cookie.value;
  });

  async function handleSignOut() {
    await signOut(auth);
    cookie.value = null;
    firebaseUser.value = null;
    navigateTo("/");
  }

  return { getUser, handleSignOut };
}
