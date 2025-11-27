<script setup lang="ts">
import type { Experience } from '../types/portfolio'

defineProps<{
  experiences: Experience[]
}>()
</script>

<template>
  <section class="card timeline">
    <header class="section-header">
      <div>
        <p class="eyebrow">Experience</p>
        <h2>事業インパクトを生む実践</h2>
      </div>
    </header>

    <ol class="timeline__list">
      <li v-for="experience in experiences" :key="experience.company" class="timeline__item">
        <div class="timeline__cap">
          <div>
            <p class="timeline__role">{{ experience.role }}</p>
            <p class="timeline__company">@ {{ experience.company }}</p>
          </div>
          <span class="timeline__period">{{ experience.period }}</span>
        </div>

        <p class="timeline__summary">
          {{ experience.summary }}
        </p>

        <div class="timeline__tech">
          <span v-for="tech in experience.techStack" :key="tech">{{ tech }}</span>
        </div>

        <ul class="timeline__achievements">
          <li v-for="achievement in experience.achievements" :key="achievement">
            {{ achievement }}
          </li>
        </ul>

        <p class="timeline__outcome">
          <strong>Outcome:</strong> {{ experience.outcome }}
        </p>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.timeline__list {
  display: flex;
  flex-direction: column;
  gap: 1.8rem;
  margin-top: 1.5rem;
}

.timeline__item {
  border-left: 2px solid var(--border-subtle);
  padding-left: 1.4rem;
  position: relative;
}

.timeline__item::before {
  content: '';
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--accent);
  position: absolute;
  left: -7px;
  top: 0.5rem;
}

.timeline__cap {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  flex-wrap: wrap;
}

.timeline__role {
  font-size: 1.1rem;
  font-weight: 600;
}

.timeline__company {
  color: var(--text-muted);
}

.timeline__period {
  font-size: 0.9rem;
  color: var(--text-muted);
}

.timeline__summary {
  margin-top: 0.6rem;
  line-height: 1.7;
}

.timeline__tech {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: 0.8rem;
}

.timeline__tech span {
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  border: 1px solid var(--border-subtle);
  font-size: 0.8rem;
}

.timeline__achievements {
  margin-top: 0.7rem;
  padding-left: 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.timeline__outcome {
  margin-top: 0.8rem;
  font-weight: 600;
}
</style>

