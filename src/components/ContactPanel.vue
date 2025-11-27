<script setup lang="ts">
import type { Certification, ContactInfo } from '../types/portfolio'

defineProps<{
  contact: ContactInfo
  certifications: Certification[]
}>()
</script>

<template>
  <section class="card contact">
    <header class="section-header">
      <div>
        <p class="eyebrow">Contact</p>
        <h2>まずは課題の棚卸しから</h2>
      </div>
    </header>

    <p class="contact__message">
      {{ contact.heroMessage }}
    </p>

    <div class="contact__grid">
      <article class="contact__card">
        <h3>Availability</h3>
        <p>{{ contact.availability }}</p>
        <p>Response: {{ contact.responseTime }}</p>
        <dl class="contact__details">
          <div>
            <dt>Location</dt>
            <dd>{{ contact.location }}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>
              <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>
            </dd>
          </div>
        </dl>
        <div class="contact__socials">
          <a v-for="social in contact.socials" :key="social.label" :href="social.url" target="_blank" rel="noreferrer">
            {{ social.label }}
          </a>
        </div>
      </article>

      <article class="contact__card">
        <h3>Certifications / Recognition</h3>
        <ul class="contact__certifications">
          <li v-for="cert in certifications" :key="cert.title">
            <p class="cert-title">{{ cert.title }}</p>
            <small>{{ cert.issuer }} / {{ cert.year }}</small>
            <span>{{ cert.focus }}</span>
          </li>
        </ul>
      </article>
    </div>
  </section>
</template>

<style scoped>
.contact__message {
  font-size: 1rem;
  line-height: 1.7;
  margin-bottom: 1.3rem;
}

.contact__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
}

.contact__card {
  border: 1px solid var(--border-subtle);
  border-radius: 1rem;
  padding: 1.2rem;
  background: var(--card-muted);
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.contact__details {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 0.7rem;
}

.contact__details dt {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.contact__details dd {
  margin: 0;
  font-weight: 600;
}

.contact__socials {
  display: flex;
  gap: 0.8rem;
  flex-wrap: wrap;
}

.contact__socials a {
  text-decoration: underline;
  font-size: 0.85rem;
}

.contact__certifications {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.cert-title {
  font-weight: 600;
}

.contact__certifications span {
  font-size: 0.85rem;
  color: var(--text-muted);
}
</style>

