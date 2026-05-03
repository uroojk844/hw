<script setup lang="ts">
import { handleGoogleLogin, handleLogin } from "~/store/auth";
</script>

<template>
  <section class="grid p-8 content-center h-dvh bg">
    <form
      class="grid gap-4 w-full max-w-md mx-auto"
      @submit.prevent="handleLogin"
    >
      <div
        class="text-amber text-xl font-bold place-self-center size-16 bg-amber-dim grid place-items-center rounded-md"
      >
        HW
      </div>
      <div class="text-center mb-4">
        <span class="text-xl sm:text-2xl text-text-secondary font-bold"
          >Welcome back!</span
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
          type="password"
          class="field-input"
          placeholder="Password"
          name="password"
          required
        />
      </div>

      <FilledButton type="submit">Sign In</FilledButton>

      <p class="text-xs">
        Don't have an account?
        <NuxtLink to="/auth/sign-up" class="text-amber">Sign up</NuxtLink>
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
