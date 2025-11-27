<script setup lang="ts">
import type { HeroProfile, Stat } from '../types/portfolio'

const props = defineProps<{
  profile: HeroProfile
  stats: Stat[]
  isDarkMode: boolean
}>()

const emit = defineEmits<{
  (event: 'toggle-theme'): void
}>()
</script>

<template>
  <section class="card hero">
    <header class="hero__header">
      <div>
        <p class="hero__availability">{{ profile.availability }}</p>
        <h1>{{ profile.name }}</h1>
        <p class="hero__title">{{ profile.title }}</p>
      </div>
      <button class="ghost-button" @click="emit('toggle-theme')">
        <span v-if="isDarkMode">☀️</span>
        <span v-else>🌙</span>
        <span class="ghost-button__label">
          {{ isDarkMode ? 'ライトモード' : 'ダークモード' }}
        </span>
      </button>
    </header>

    <p class="hero__description">
      {{ profile.description }}
    </p>

    <div class="hero__keywords">
      <span v-for="keyword in profile.keywords" :key="keyword">{{ keyword }}</span>
    </div>

    <div class="hero__actions">
      <a
        v-for="action in profile.actions"
        :key="action.label"
        :href="action.href"
        class="cta-button"
        :class="[`cta-button--${action.variant}`]"
        :target="action.external ? '_blank' : undefined"
        rel="noreferrer"
      >
        {{ action.label }}
      </a>
    </div>

    <div class="hero__stats">
      <article v-for="stat in props.stats" :key="stat.label" class="hero__stat">
        <p class="hero__stat-value">{{ stat.value }}</p>
        <p class="hero__stat-label">{{ stat.label }}</p>
        <p class="hero__stat-description">{{ stat.description }}</p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 2.5rem;
}

.hero__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  flex-wrap: wrap;
}

.hero__availability {
  font-size: 0.9rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.hero__title {
  font-size: 1.2rem;
  color: var(--text-muted);
}

.hero__description {
  line-height: 1.8;
  font-size: 1rem;
  color: var(--text-body);
}

.hero__keywords {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.hero__keywords span {
  border-radius: 999px;
  padding: 0.35rem 0.9rem;
  background: var(--pill-bg);
  border: 1px solid var(--border-subtle);
  font-size: 0.85rem;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
}

.hero__stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 0.9rem;
}

.hero__stat {
  padding: 1.2rem;
  border: 1px solid var(--border-subtle);
  border-radius: 1rem;
  background: var(--card-muted);
}

.hero__stat-value {
  font-size: 1.6rem;
  font-weight: 600;
}

.hero__stat-label {
  margin-top: 0.4rem;
  font-weight: 500;
}

.hero__stat-description {
  color: var(--text-muted);
  font-size: 0.9rem;
}

@media (max-width: 768px) {
  .hero {
    padding: 1.8rem;
  }
}
</style>

