<script setup lang="ts">
type TJobMode = "walkin" | "remote";

const selectedJobMode = ref<TJobMode>("walkin");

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
  <div class="hero">
    <!-- <div class="hero-badge">2,400+ walk-in interviews listed today</div> -->
    <h1>Find your next<br /><em>opportunity,</em><br />walk right in.</h1>
    <p>
      Discover walk-in interviews happening near you on any date, or browse
      remote roles — all filtered by the skills you bring to the table.
    </p>
  </div>
</template>
