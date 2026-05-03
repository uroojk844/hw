<script setup lang="ts">
import { jobsList } from "~/mocks/jobs";

const { pageSize = 10 } = defineProps<{
  pageSize?: number;
}>();

const route = useRoute();
const router = useRouter();

const totalPages = computed(() => Math.ceil(jobsList.length / pageSize));

const currentPage = computed({
  get() {
    return Number(route.query.page) || 1;
  },
  set(newPage) {
    router.push({
      query: { ...route.query, page: newPage },
    });
  },
});
</script>

<template>
  <ClientOnly>
    <div class="pagination">
      <button
        class="page-btn"
        @click="currentPage--"
        :disabled="currentPage === 1"
      >
        <Icon name="mdi:chevron-left" />
      </button>
      <button
        v-for="page in totalPages"
        :key="page"
        @click="currentPage = page"
        class="page-btn"
        :class="{ active: currentPage === page }"
      >
        {{ page }}
      </button>
      <button
        class="page-btn"
        @click="currentPage++"
        :disabled="currentPage === totalPages"
      >
        <Icon name="mdi:chevron-right" />
      </button>
    </div>
  </ClientOnly>
</template>
