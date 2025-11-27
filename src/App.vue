<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import HeroSection from './components/HeroSection.vue'
import SkillGrid from './components/SkillGrid.vue'
import ExperienceTimeline from './components/ExperienceTimeline.vue'
import ProjectShowcase from './components/ProjectShowcase.vue'
import ImpactHighlights from './components/ImpactHighlights.vue'
import ContactPanel from './components/ContactPanel.vue'

import {
  certifications,
  contact,
  experiences,
  heroProfile,
  impactHighlights,
  projects,
  skillSets,
  stats
} from './data/portfolio'
import type { ThemeMode } from './types/portfolio'

const theme = ref<ThemeMode>('dark')

const applyTheme = (mode: ThemeMode) => {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', mode)
  }
  if (typeof window !== 'undefined') {
    window.localStorage.setItem('portfolio-theme', mode)
  }
}

const toggleTheme = () => {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
}

onMounted(() => {
  const stored = typeof window !== 'undefined' ? window.localStorage.getItem('portfolio-theme') : null
  if (stored === 'light' || stored === 'dark') {
    theme.value = stored
  } else if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: light)').matches) {
    theme.value = 'light'
  } else {
    theme.value = 'dark'
  }
  applyTheme(theme.value)
})

watch(theme, (mode) => applyTheme(mode))
</script>

<template>
  <main class="layout">
    <HeroSection :profile="heroProfile" :stats="stats" :is-dark-mode="theme === 'dark'" @toggle-theme="toggleTheme" />
    <SkillGrid :skill-sets="skillSets" />
    <ExperienceTimeline :experiences="experiences" />
    <ImpactHighlights :highlights="impactHighlights" />
    <ProjectShowcase :projects="projects" />
    <ContactPanel :contact="contact" :certifications="certifications" />
  </main>
</template>
