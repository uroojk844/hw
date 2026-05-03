<template>
  <button type="button" class="apply-btn">
    <slot></slot>
  </button>
</template>

<style scoped>
@reference "~/assets/css/main.css";

.apply-btn {
  @apply py-2 px-5 flex justify-center items-center bg-amber border-none text-[#0d0d14] rounded-sm font-sora text-[13px] font-bold cursor-pointer transition-all duration-200 tracking-[0.3px];
}

.apply-btn:hover {
  @apply bg-[#fdb340];
}

.apply-btn.outline {
  @apply bg-transparent border border-border-hover text-text-secondary;
}

.apply-btn.outline:hover {
  @apply text-amber bg-amber-dim;
}

.apply-btn:disabled {
  @apply cursor-not-allowed bg-text-muted;
}
</style>
