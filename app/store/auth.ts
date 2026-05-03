import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  validatePassword,
} from "firebase/auth";
import { auth, provider } from "~/firebase/config";

type IFormData = {
  email: string;
  password: string;
};

export async function handleLogin(event: SubmitEvent) {
  let formData = new FormData(event.target as HTMLFormElement);
  let { email, password } = Object.fromEntries(formData) as IFormData;
  try {
    let res = await signInWithEmailAndPassword(auth, email, password);
    console.log(res.user);
  } catch (e) {
    console.error(e);
  }
}

export async function handleSignUp(event: SubmitEvent) {
  let formData = new FormData(event.target as HTMLFormElement);
  let { email, password } = Object.fromEntries(formData) as IFormData;
  try {
    const status = await validatePassword(auth, password);
    if (!status.isValid) {
      let res = await createUserWithEmailAndPassword(auth, email, password);
      console.log(res.user);
    } else console.log(status);
  } catch (e) {
    console.error(e);
  }
}

export async function handleGoogleLogin() {
  try {
    await signInWithPopup(auth, provider);
    navigateTo("/");
  } catch (e) {
    console.log(e);
  }
}
