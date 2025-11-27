<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Project } from '../types/portfolio'

const props = defineProps<{
  projects: Project[]
}>()

const domainFilter = ref<'ALL' | Project['domain']>('ALL')

const domains = computed(() => {
  const set = new Set<Project['domain']>(props.projects.map((project) => project.domain))
  return ['ALL', ...Array.from(set)]
})

const filteredProjects = computed(() =>
  domainFilter.value === 'ALL'
    ? props.projects
    : props.projects.filter((project) => project.domain === domainFilter.value)
)
</script>

<template>
  <section class="card projects">
    <header class="section-header">
      <div>
        <p class="eyebrow">Projects</p>
        <h2>主要プロジェクト</h2>
      </div>
      <div class="tabs">
        <button
          v-for="domain in domains"
          :key="domain"
          :class="['tab', { 'tab--active': domain === domainFilter }]"
          @click="domainFilter = domain as typeof domainFilter"
        >
          {{ domain }}
        </button>
      </div>
    </header>

    <div class="project-grid">
      <article v-for="project in filteredProjects" :key="project.title" class="project-card">
        <header class="project-card__header">
          <p class="project-card__domain">{{ project.domain }}</p>
          <span class="chip">{{ project.status }}</span>
        </header>

        <h3>{{ project.title }}</h3>
        <p class="project-card__description">
          {{ project.description }}
        </p>

        <ul class="project-card__highlights">
          <li v-for="highlight in project.highlights" :key="highlight">
            {{ highlight }}
          </li>
        </ul>

        <div class="project-card__stack">
          <span v-for="tech in project.stack" :key="tech">{{ tech }}</span>
        </div>

        <dl class="project-card__metrics">
          <div v-for="metric in project.metrics" :key="metric.label">
            <dt>{{ metric.label }}</dt>
            <dd>
              <span>{{ metric.value }}</span>
              <small>{{ metric.detail }}</small>
            </dd>
          </div>
        </dl>

        <div class="project-card__links" v-if="project.repo || project.demo">
          <a v-if="project.repo" :href="project.repo" target="_blank" rel="noreferrer">Repository</a>
          <a v-if="project.demo" :href="project.demo" target="_blank" rel="noreferrer">Live Demo</a>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.2rem;
}

.project-card {
  border: 1px solid var(--border-subtle);
  border-radius: 1rem;
  padding: 1.4rem;
  background: var(--card-muted);
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.project-card__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.85rem;
  color: var(--text-muted);
}

.project-card__domain {
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.project-card__description {
  color: var(--text-body);
}

.project-card__highlights {
  padding-left: 1.1rem;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.project-card__stack {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.project-card__stack span {
  border-radius: 6px;
  padding: 0.2rem 0.6rem;
  background: var(--pill-bg);
  font-size: 0.8rem;
}

.project-card__metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 0.8rem;
}

.project-card__metrics dt {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.project-card__metrics dd {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
}

.project-card__metrics small {
  display: block;
  font-size: 0.75rem;
  font-weight: 400;
  color: var(--text-muted);
}

.project-card__links {
  display: flex;
  gap: 0.9rem;
  flex-wrap: wrap;
}

.project-card__links a {
  font-size: 0.85rem;
  text-decoration: underline;
}
</style>

