<script setup lang="ts">
import type { IJobPosting } from "~/mocks/jobs";

defineProps<{
  job: IJobPosting;
}>();
</script>

<template>
  <NuxtLink :to="'/job/details/'+job.id" class="job-card" :class="{ featured: job.isFeatured }">
    <div class="job-card-top">
      <div
        class="company-logo"
        style="background: rgba(245, 166, 35, 0.12); color: #f5a623"
      >
        {{ job.company.shortName }}
      </div>
      <div class="card-info">
        <div class="job-title">{{ job.title }}</div>
        <div class="company-name">{{ job.company.name }}</div>
      </div>
    </div>
    <LazyBanner v-if="job.walkIn.isWalkIn">
      <span class="text-sm">📅</span>
      Walk-in: {{ job.walkIn.displayDate }} · {{ job.walkIn.time }}
    </LazyBanner>
    <div class="job-meta">
      <Badge type="meta">
        <Icon name="mdi:map-marker-outline" size="13" />
        {{ job.location.area }}, {{ job.location.city }}
      </Badge>
      <Badge v-for="tag in job.tags" :key="tag" :tag>
        {{ tag }}
      </Badge>
    </div>
    <div class="flex flex-wrap gap-2">
      <Badge v-for="skill in job.skills" :key="skill" type="skill">
        {{ skill }}
      </Badge>
    </div>
    <div class="job-card-bottom">
      <div class="salary">{{ job.salary.currency }}{{ job.salary.range }}</div>
      <FilledButton>View Details →</FilledButton>
    </div>
  </NuxtLink>
</template>

<style scoped>
.job-card {
  background: var(--color-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition: all 0.25s;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.job-card:hover {
  border-color: var(--color-border-hover);
  transform: translateY(-2px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
}

.job-card.featured {
  border-color: rgba(245, 166, 35, 0.3);
  background: linear-gradient(135deg, #1a1e2a 0%, #1e1a10 100%);
}

.job-card.featured::before {
  content: "Featured";
  position: absolute;
  top: 0;
  right: 0;
  background: var(--color-amber);
  color: #0d0f14;
  font-size: 10px;
  font-weight: 700;
  padding: 3px 9px;
  border-bottom-left-radius: 18px;
  letter-spacing: 0.5px;
}

.job-card-top {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.company-logo {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  border: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 16px;
  flex-shrink: 0;
  letter-spacing: -1px;
}

.card-info {
  flex: 1;
  min-width: 0;
}

.job-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: 4px;
  line-height: 1.3;
}

.company-name {
  font-size: 13px;
  color: var(--color-text-secondary);
  font-weight: 400;
}

.job-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}

.job-card-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 14px;
  border-top: 1px solid var(--color-border);
  margin-top: auto;
}

.salary {
  font-size: 15px;
  font-weight: 600;
  color: var(--color-text-primary);
}

.salary span {
  font-size: 12px;
  font-weight: 400;
  color: var(--color-text-muted);
}
</style>
