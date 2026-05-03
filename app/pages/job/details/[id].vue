<script setup lang="ts">
import { useJobStore } from "~/store/job.store";

const jobStore = useJobStore();
const { getJobs } = storeToRefs(jobStore);
onMounted(() => jobStore.fetchJobs());
</script>

<template>
  {{ getJobs }}
  {{ $route.params }}
</template>
