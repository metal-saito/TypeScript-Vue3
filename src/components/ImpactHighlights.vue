<script setup lang="ts">
import type { ImpactHighlight } from '../types/portfolio'

defineProps<{
  highlights: ImpactHighlight[]
}>()
</script>

<template>
  <section class="card impact">
    <header class="section-header">
      <div>
        <p class="eyebrow">Impact</p>
        <h2>価値提供の型</h2>
      </div>
    </header>

    <div class="impact__grid">
      <article v-for="highlight in highlights" :key="highlight.title" class="impact-card">
        <div class="impact-card__badge">{{ highlight.badge }}</div>
        <h3>{{ highlight.title }}</h3>
        <p>{{ highlight.description }}</p>
        <dl class="impact-card__metrics">
          <div v-for="metric in highlight.metrics" :key="metric.label">
            <dt>{{ metric.label }}</dt>
            <dd>
              <span>{{ metric.value }}</span>
              <small>{{ metric.detail }}</small>
            </dd>
          </div>
        </dl>
      </article>
    </div>
  </section>
</template>

<style scoped>
.impact__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.1rem;
}

.impact-card {
  border: 1px solid var(--border-subtle);
  border-radius: 1rem;
  padding: 1.2rem;
  background: var(--card-muted);
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.impact-card__badge {
  align-self: flex-start;
  padding: 0.2rem 0.8rem;
  border-radius: 999px;
  background: var(--pill-bg);
  font-size: 0.75rem;
  letter-spacing: 0.08em;
}

.impact-card__metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 0.8rem;
}

.impact-card__metrics dt {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.impact-card__metrics dd {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
}

.impact-card__metrics small {
  display: block;
  font-size: 0.75rem;
  color: var(--text-muted);
}
</style>

