<script lang="ts" setup>
const { type = "badge" } = defineProps<{
  tag?: string;
  type?: "badge" | "skill" | "meta";
}>();
</script>

<template>
  <span
    class="text-[11px] border"
    :class="{
      'badge-urgent': tag === 'Urgent',
      'badge-walkin': tag === 'Walk-in',
      'badge-remote': tag === 'Remote',
      'skill-badge': type === 'skill',
      badge: type === 'badge',
      'meta-chip': type === 'meta',
    }"
  >
    <slot></slot>
  </span>
</template>

<style scoped>
@reference "~/assets/css/main.css";

.meta-chip {
  @apply flex items-center gap-1.25 text-xs text-text-muted bg-surface py-1 px-2.5 rounded-[6px] border border-border;
}

.skill-badge {
  @apply font-medium rounded-[6px] py-1 px-2.5 text-text-muted border-border;
  background: rgba(255, 255, 255, 0.04);
}

.badge {
  @apply font-semibold rounded-full py-[3px] px-2.5 border-border bg-surface text-text-secondary;
}

.badge-walkin {
  @apply text-teal;
  background: rgba(45, 212, 191, 0.1);
  border-color: rgba(45, 212, 191, 0.25);
}

.badge-remote {
  @apply text-purple;
  background: rgba(167, 139, 250, 0.1);
  border-color: rgba(167, 139, 250, 0.25);
}

.badge-urgent {
  @apply text-coral;
  background: rgba(255, 107, 107, 0.1);
  border-color: rgba(255, 107, 107, 0.25);
}
</style>
