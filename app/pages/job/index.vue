<script setup lang="ts">
import Card from "~/components/Card.vue";
import Foot from "~/components/Foot.vue";
import JobFilter from "~/components/JobFilter.vue";
import NavBar from "~/components/NavBar.vue";
import { jobsList } from "~/mocks/jobs";
</script>

<template>
  <NavBar />
  <div class="max-w-[1100px] mx-auto my-8 px-8 sm:px-12">
    <JobFilter />
    <div class="jobs-grid mt-8">
      <Card v-for="job in jobsList" :key="job.id" :job />
    </div>
    <Pagination />
  </div>
  <Foot />
</template>
