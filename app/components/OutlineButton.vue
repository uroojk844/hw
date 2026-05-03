<template>
  <button type="button" class="btn-ghost"><slot></slot></button>
</template>

<style scoped>
@reference "~/assets/css/main.css";

.btn-ghost {
  @apply flex items-center gap-2 justify-center;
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
</style>
