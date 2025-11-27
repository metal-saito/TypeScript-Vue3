<script setup lang="ts">
import { computed, ref } from 'vue'
import type { SkillLevel, SkillSet } from '../types/portfolio'

const props = defineProps<{
  skillSets: SkillSet[]
}>()

const tabs: (SkillLevel | 'all')[] = ['all', 'Mastery', 'Expert', 'Advanced', 'Core']
const activeTab = ref<(typeof tabs)[number]>('all')

const filteredSkills = computed(() =>
  activeTab.value === 'all'
    ? props.skillSets
    : props.skillSets.filter((skill) => skill.level === activeTab.value)
)
</script>

<template>
  <section class="card">
    <header class="section-header">
      <div>
        <p class="eyebrow">Capabilities</p>
        <h2>技術スタックと強み</h2>
      </div>
      <div class="tabs">
        <button
          v-for="tab in tabs"
          :key="tab"
          :class="['tab', { 'tab--active': tab === activeTab }]"
          @click="activeTab = tab"
        >
          {{ tab === 'all' ? 'All' : tab }}
        </button>
      </div>
    </header>

    <div class="skill-grid">
      <article v-for="skill in filteredSkills" :key="skill.area" class="skill-card">
        <div class="skill-card__header">
          <h3>{{ skill.area }}</h3>
          <span class="chip">{{ skill.level }}</span>
        </div>
        <p class="skill-card__summary">
          {{ skill.summary }}
        </p>
        <p class="skill-card__focus">Focus: {{ skill.focus }}</p>
        <ul class="skill-card__proof-points">
          <li v-for="point in skill.proofPoints" :key="point">{{ point }}</li>
        </ul>
        <div class="skill-card__keywords">
          <span v-for="keyword in skill.keywords" :key="keyword">{{ keyword }}</span>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.section-header {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;
}

.eyebrow {
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-size: 0.8rem;
  color: var(--text-muted);
}

.tabs {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.tab {
  border: 1px solid transparent;
  background: var(--pill-bg);
  padding: 0.4rem 0.9rem;
  border-radius: 999px;
  font-size: 0.85rem;
  transition: border 0.2s ease, background 0.2s ease;
}

.tab--active {
  border-color: var(--border-strong);
  background: var(--card-muted);
}

.skill-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 1.2rem;
}

.skill-card {
  border: 1px solid var(--border-subtle);
  border-radius: 1rem;
  padding: 1.3rem;
  background: var(--card-muted);
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.skill-card__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
}

.chip {
  border-radius: 999px;
  padding: 0.2rem 0.7rem;
  font-size: 0.75rem;
  border: 1px solid var(--border-subtle);
}

.skill-card__summary {
  line-height: 1.6;
  color: var(--text-body);
}

.skill-card__focus {
  font-weight: 600;
  font-size: 0.95rem;
}

.skill-card__proof-points {
  padding-left: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  color: var(--text-body);
}

.skill-card__keywords {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.skill-card__keywords span {
  border-radius: 6px;
  padding: 0.25rem 0.6rem;
  border: 1px dashed var(--border-subtle);
  font-size: 0.8rem;
}
</style>

