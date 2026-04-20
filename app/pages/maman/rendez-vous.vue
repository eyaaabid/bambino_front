<template>
  <NuxtLayout name="dashboard">
    <div class="dash-welcome dash-welcome--rendez-vous">
      <div class="dash-welcome-text">
        <h1>Mes rendez-vous</h1>
        <p>Gérez tous vos rendez-vous médicaux en un seul endroit</p>
      </div>
      <div class="dash-welcome-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
      </div>
    </div>

    <div class="dash-stats count-stats">
      <div class="dash-stat-card">
        <div class="dash-stat-header">
          <span class="dash-stat-label">Rendez-vous à venir</span>
          <div class="dash-stat-icon dash-stat-icon--rose small">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          </div>
        </div>
        <div class="dash-stat-value">{{ upcoming.length }}</div>
      </div>
      <div class="dash-stat-card">
        <div class="dash-stat-header">
          <span class="dash-stat-label">Rendez-vous passés</span>
          <div class="dash-stat-icon dash-stat-icon--violet small">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
          </div>
        </div>
        <div class="dash-stat-value">{{ past.length }}</div>
      </div>
    </div>

    <div class="dash-filter-bar">
      <div class="dash-filter-group">
        <div class="dash-tabs">
          <button class="dash-tab" :class="{ active: filter === 'all' }" @click="filter = 'all'">Tous</button>
          <button class="dash-tab" :class="{ active: filter === 'upcoming' }" @click="filter = 'upcoming'">À venir</button>
          <button class="dash-tab" :class="{ active: filter === 'past' }" @click="filter = 'past'">Passés</button>
        </div>
      </div>
    </div>

    <div class="dash-appointment-list">
      <template v-if="filter === 'upcoming' || filter === 'all'">
        <div v-for="rdv in upcoming" :key="rdv.id" class="dash-appointment-card">
          <div class="dash-appointment-main">
            <div class="dash-appointment-date">
              <span class="dash-appointment-day">{{ dayFromDate(rdv.date) }}</span>
              <span class="dash-appointment-month">{{ monthFromDate(rdv.date) }}</span>
            </div>
            <div class="dash-appointment-content">
              <div class="dash-appointment-header">
                <h3>{{ rdv.type }}</h3>
                <span class="dash-badge dash-badge--upcoming">À venir</span>
              </div>
              <div class="dash-appointment-details">
                <div class="dash-detail-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  <span>{{ rdv.time }}</span>
                </div>
                <div class="dash-detail-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  <span>{{ rdv.professional_name || '—' }}</span>
                </div>
                <div v-if="rdv.location" class="dash-detail-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  <span>{{ rdv.location }}</span>
                </div>
              </div>
              <div v-if="rdv.notes" class="dash-appointment-note">
                <span>Note: {{ rdv.notes }}</span>
              </div>
            </div>
            <div class="dash-appointment-arrow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
            </div>
          </div>
        </div>
      </template>
      <template v-if="filter === 'past' || filter === 'all'">
        <div v-for="rdv in past" :key="rdv.id" class="dash-appointment-card">
          <div class="dash-appointment-main">
            <div class="dash-appointment-date dash-appointment-date--gray">
              <span class="dash-appointment-day">{{ dayFromDate(rdv.date) }}</span>
              <span class="dash-appointment-month">{{ monthFromDate(rdv.date) }}</span>
            </div>
            <div class="dash-appointment-content">
              <div class="dash-appointment-header">
                <h3>{{ rdv.type }}</h3>
                <span class="dash-badge dash-badge--completed">Complété</span>
              </div>
              <div class="dash-appointment-details">
                <div class="dash-detail-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  <span>{{ rdv.time }}</span>
                </div>
                <div class="dash-detail-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  <span>{{ rdv.professional_name || '—' }}</span>
                </div>
                <div v-if="rdv.location" class="dash-detail-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  <span>{{ rdv.location }}</span>
                </div>
              </div>
              <div v-if="rdv.recommendations" class="dash-appointment-result">
                <div class="dash-result-header">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                  <span>Recommandations</span>
                </div>
                <p>{{ rdv.recommendations }}</p>
              </div>
            </div>
            <div class="dash-appointment-arrow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
            </div>
          </div>
        </div>
      </template>
    </div>

    <p v-if="!loading && displayedList.length === 0" class="dash-no-rdv">Aucun rendez-vous.</p>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const api = useApi()
const upcoming = ref([])
const past = ref([])
const loading = ref(true)
const filter = ref('all')

const displayedList = computed(() => {
  if (filter.value === 'upcoming') return upcoming.value
  if (filter.value === 'past') return past.value
  return [...upcoming.value, ...past.value]
})

const months = ['janv', 'fév', 'mar', 'avr', 'mai', 'juin', 'juil', 'août', 'sept', 'oct', 'nov', 'déc']

function dayFromDate(d) {
  if (!d) return '–'
  const parts = d.split('/')
  return parts[0] || '–'
}

function monthFromDate(d) {
  if (!d) return ''
  const parts = d.split('/')
  const n = parseInt(parts[1], 10)
  return months[n - 1] || ''
}

onMounted(async () => {
  if (!api.getToken()) {
    await navigateTo('/maman/signin')
    return
  }
  try {
    const data = await api.get<{ upcoming: unknown[]; past: unknown[] }>('maman/rendez-vous')
    upcoming.value = data.upcoming || []
    past.value = data.past || []
  } catch {
    await navigateTo('/maman/signin')
  } finally {
    loading.value = false
  }
})
</script>
