<script setup lang="ts">
import Card from "~/components/Card.vue";
import Foot from "~/components/Foot.vue";
import JobFilter from "~/components/JobFilter.vue";
import NavBar from "~/components/NavBar.vue";
import { jobsList } from "~/mocks/jobs";

const route = useRoute();
const filteredJob = computed(() =>
  jobsList.filter((job) =>
    route.params.type === "walkin" ? job.walkIn.isWalkIn : !job.walkIn.isWalkIn,
  ),
);
</script>

<template>
  <NavBar />
  <Container class="my-8">
    <JobFilter :jobMode="$route.params.type as any" />
    <div class="jobs-grid mt-8">
      <Card v-for="job in filteredJob" :key="job.id" :job />
    </div>
    <Pagination />
  </Container>
  <Foot />
</template>
