<script setup lang="ts">
import { useAuthState } from "~/store/user.store";

const { getUser, handleSignOut } = useAuthState();
</script>

<template>
  {{ getUser?.displayName }}

  <FilledButton v-if="getUser" @click="handleSignOut">Log out</FilledButton>
</template>
