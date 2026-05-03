<template>
  <div class="search-row remote-row">
    <div class="field-group">
      <label class="field-label">Job Title / Role</label>
      <input
        type="text"
        class="field-input"
        placeholder="e.g. Frontend Developer, Data Analyst..."
      />
    </div>
    <div class="field-group">
      <label class="field-label">Work Type</label>
      <select class="field-input">
        <option>Fully Remote</option>
        <option>Remote-first</option>
        <option>Async-friendly</option>
        <option>Part-time Remote</option>
      </select>
    </div>
    <FilledButton class="flex-1">
      <Icon name="mdi:magnify" size="16" />
      Find Remote Jobs
    </FilledButton>
  </div>
</template>
