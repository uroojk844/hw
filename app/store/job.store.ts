import { jobsList, type IJobPosting } from "~/mocks/jobs";

export const useJobStore = defineStore("jobStore", () => {
  const jobs = ref<IJobPosting[]>([]);

  const getJobs = computed(() => jobs.value);

  async function fetchJobs() {
    try {
      const res = await fakeResolve(jobsList);
      jobs.value = res;
    } catch (error) {
      console.log(error);
    }
  }

  return { getJobs, fetchJobs };
});
