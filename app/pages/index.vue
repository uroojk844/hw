<script setup lang="ts">
import { jobsList } from "~/mocks/jobs";

const route = useRoute();

const PAGE_SIZE = 10;
const start = computed(() => PAGE_SIZE * (Number(route.query?.page || 1) - 1));
const end = computed(() => PAGE_SIZE * Number(route.query?.page || 1));

const paginatedResults = computed(() => {
  return jobsList.slice(start.value, end.value);
});
</script>

<template>
  <NavBar />
  <Hero />
  <Container>
    <JobFilter showToggle />
  </Container>
  <LazyStatsRow />
  <div class="results-section max-sm:px-6">
    <div class="results-header">
      <div class="results-title">
        Showing <strong>{{ paginatedResults.length }} results</strong> for
        walk-in interviews ·
        <strong>React.js</strong>
      </div>
      <div class="results-sort">
        <span class="sort-label">Sort by</span>
        <select class="sort-select">
          <option>Interview Date</option>
          <option>Salary: High to Low</option>
          <option>Most Recent</option>
          <option>Closest Location</option>
        </select>
      </div>
    </div>
    <div class="jobs-grid">
      <LazyCard v-for="job in paginatedResults" :key="job.id" :job />
    </div>
    <LazyPagination :pageSize="PAGE_SIZE" />
  </div>
  <LazyFoot />
</template>
