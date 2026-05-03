<script setup lang="ts">
import { handleGoogleLogin, handleSignUp } from "~/store/auth";
const pass = ref("");
const cpass = ref("");

const isPasswordMatching = computed(() => pass.value === cpass.value);
</script>

<template>
  <section class="grid p-8 content-center h-dvh bg">
    <form
      class="grid gap-4 w-full max-w-md mx-auto"
      @submit.prevent="handleSignUp"
    >
      <div
        class="text-amber text-xl font-bold place-self-center size-16 bg-amber-dim grid place-items-center rounded-md"
      >
        HW
      </div>
      <div class="text-center mb-4">
        <span class="text-xl sm:text-2xl text-text-secondary font-bold"
          >Welcome to HireWalk</span
        >
        <p
          class="font-normal text-text-muted text-xs max-w-xs justify-self-center"
        >
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Vel,
          blanditiis.
        </p>
      </div>

      <div class="field-group">
        <label class="field-label">Email</label>
        <input
          type="email"
          class="field-input"
          placeholder="user@example.com"
          name="email"
          required
        />
      </div>

      <div class="field-group">
        <label class="field-label">Password</label>
        <input
          v-model="pass"
          type="password"
          class="field-input"
          placeholder="Password"
          name="password"
          required
        />
      </div>

      <div class="field-group">
        <label class="field-label">Confirm Password</label>
        <input
          v-model="cpass"
          type="Confirm password"
          class="field-input"
          placeholder="Password"
        />
      </div>

      <FilledButton type="submit" :disabled="!isPasswordMatching">
        Sign Up
      </FilledButton>

      <p class="text-xs">
        Already have an account?
        <NuxtLink to="/auth/sign-in" class="text-amber">Sign In</NuxtLink>
      </p>

      <div
        class="grid items-center gap-2 grid-cols-[auto_max-content_auto] mb-4 mt-3 text-text-muted text-xs"
      >
        <hr class="border-border" />
        <span>OR</span>
        <hr class="border-border" />
      </div>

      <OutlineButton @click="handleGoogleLogin">
        <Icon name="logos:google-icon" size="14" />
        Continue with google
      </OutlineButton>
    </form>
  </section>
</template>
