<template>
  <div class="search-row">
    <div class="field-group">
      <label class="field-label">Interview Date</label>
      <input type="date" class="field-input" />
    </div>
    <div class="field-group">
      <label class="field-label">Location / City</label>
      <input
        type="text"
        class="field-input"
        placeholder="e.g. Bangalore, Delhi, Pune..."
      />
    </div>
    <div class="field-group">
      <label class="field-label">Experience Level</label>
      <select class="field-input">
        <option value="">Any Experience</option>
        <option>Fresher (0–1 yr)</option>
        <option>Junior (1–3 yrs)</option>
        <option>Mid-level (3–6 yrs)</option>
        <option>Senior (6+ yrs)</option>
      </select>
    </div>
    <FilledButton class="border border-amber flex-1">
      <Icon name="mdi:magnify" size="16" />
      Search
    </FilledButton>
  </div>
</template>
