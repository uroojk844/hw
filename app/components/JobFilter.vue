<script setup lang="ts">
type TJobMode = "walkin" | "remote";

const { showToggle = false, jobMode = "walkin" } = defineProps<{
  showToggle?: boolean;
  jobMode?: TJobMode;
}>();

const selectedJobMode = ref<TJobMode>(jobMode);

const modes: {
  icon: string;
  label: string;
  type: TJobMode;
}[] = [
  {
    icon: "🚶",
    label: "Walk-in Interviews",
    type: "walkin",
  },
  {
    icon: "💻",
    label: "Remote Jobs",
    type: "remote",
  },
];
</script>

<template>
  <div v-if="showToggle" class="mode-toggle">
    <button
      class="mode-btn"
      :class="{ active: selectedJobMode === mode.type }"
      v-for="mode in modes"
      @click="selectedJobMode = mode.type"
    >
      <span class="mode-icon">{{ mode.icon }}</span>
      {{ mode.label }}
    </button>
  </div>

  <!-- SEARCH PANEL -->
  <div class="search-panel">
    <LazySearchPanelWalkIn v-if="selectedJobMode === 'walkin'" />
    <LazySearchPanelRomote v-else />
    <div class="skills-row">
      <span class="skills-label">Filter by skill:</span>
      <button class="skill-tag active" onclick="toggleSkill(this)">
        React.js
      </button>
      <button class="skill-tag">+ Add skill</button>
    </div>
  </div>
</template>
