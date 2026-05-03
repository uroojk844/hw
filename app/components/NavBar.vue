<script setup lang="ts">
import { useAuthState } from "~/store/user.store";

const { getUser } = useAuthState();

const isNavOpen = ref<boolean>(false);
function toggleNav() {
  isNavOpen.value = !isNavOpen.value;
  if (!isNavOpen.value) {
    document.body.classList.remove("max-lg:overflow-hidden");
  } else document.body.classList.add("max-lg:overflow-hidden");
}

const route = useRoute();
watch(() => route.path, toggleNav);
</script>

<template>
  <nav class="flex" :class="{ 'max-lg:h-dvh': isNavOpen }">
    <div class="flex justify-between items-center">
      <NuxtLink to="/" class="logo">
        <div class="logo-mark">HW</div>
        <span class="logo-text">Hire<span>Walk</span></span>
      </NuxtLink>
      <button
        class="lg:hidden flex items-center text-amber cursor-pointer"
        @click="toggleNav"
      >
        <Icon name="uil:bars" size="42" />
      </button>
    </div>
    <ul
      class="nav-links flex gap-8 max-lg:flex-col"
      :class="{ 'max-lg:hidden': !isNavOpen }"
    >
      <li><NuxtLink to="/job/walkin">Walk-in Drives</NuxtLink></li>
      <li><NuxtLink to="/job/remote">Remote Jobs</NuxtLink></li>
      <li><NuxtLink to="#">Companies</NuxtLink></li>
      <li><NuxtLink to="#">Salary Insights</NuxtLink></li>
    </ul>
    <div
      class="flex gap-3 items-center"
      :class="{ 'max-lg:hidden': !isNavOpen }"
    >
      <NuxtLink to="/profile" v-if="getUser" class="btn-ghost">
        {{ getUser.displayName }}
      </NuxtLink>
      <NuxtLink to="/auth/sign-in" v-else class="btn-ghost">Sign in</NuxtLink>
      <NuxtLink to="/job/create" class="btn-amber">Post a Job</NuxtLink>
    </div>
  </nav>
</template>

<style>
@reference "~/assets/css/main.css";

nav {
  @apply flex lg:items-center justify-between border-b border-border sticky top-0 px-8 sm:px-12 py-4 sm:py-5 max-lg:flex-col;
  backdrop-filter: blur(20px);
  z-index: 100;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
}

.logo-mark {
  @apply size-9 bg-amber rounded-[10px] flex items-center justify-center font-bold text-base text-bg tracking-[-1px];
}

.logo-text {
  font-family: "DM Serif Display", serif;
  font-size: 22px;
  color: var(--color-text-primary);
  letter-spacing: -0.5px;
}

.logo-text span {
  color: var(--color-amber);
}

@media screen and (width<1024px) {
  nav .nav-links a {
    font-size: 16px;
  }
}

.nav-links a {
  color: var(--color-text-secondary);
  text-decoration: none;
  font-size: 14px;
  font-weight: 400;
  transition: color 0.2s;

  &.router-link-exact-active {
    color: var(--color-amber);
  }
}

.nav-links a:hover {
  color: var(--color-text-primary);
}

.btn-ghost {
  background: transparent;
  border: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  padding: 8px 18px;
  border-radius: var(--radius-sm);
  font-size: 13px;
  font-family: "Sora", sans-serif;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-ghost:hover {
  border-color: var(--color-border-hover);
  color: var(--color-text-primary);
}

.btn-amber {
  background: var(--color-amber);
  border: none;
  color: #0d0f14;
  padding: 8px 20px;
  border-radius: var(--radius-sm);
  font-size: 13px;
  font-weight: 600;
  font-family: "Sora", sans-serif;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-amber:hover {
  background: #fdb340;
}
</style>
