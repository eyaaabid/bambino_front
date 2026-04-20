<template>
  <NuxtLayout name="pro-dashboard">
    <!-- Header Banner -->
    <div class="dash-welcome dash-welcome--pro">
      <div class="dash-welcome-text">
        <h1>Tableau de Bord</h1>
        <p>Gestion des dossiers de vos patientes</p>
      </div>
      <div class="dash-welcome-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
      </div>
    </div>

    <!-- Quick Stats -->
    <div class="dash-stats dash-stats--pro">
      <div class="dash-stat-card">
        <div class="dash-stat-info">
          <span class="dash-stat-label">Patientes actives</span>
          <span class="dash-stat-value">{{ dashboard?.stats?.active_patients ?? '–' }}</span>
        </div>
        <div class="dash-stat-icon dash-stat-icon--pink">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        </div>
      </div>
      <div class="dash-stat-card">
        <div class="dash-stat-info">
          <span class="dash-stat-label">RDV aujourd'hui</span>
          <span class="dash-stat-value">{{ dashboard?.stats?.today_appointments ?? '–' }}</span>
        </div>
        <div class="dash-stat-icon dash-stat-icon--violet">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
        </div>
      </div>
      <div class="dash-stat-card">
        <div class="dash-stat-info">
          <span class="dash-stat-label">Messages non lus</span>
          <span class="dash-stat-value">{{ dashboard?.stats?.unread_messages ?? '–' }}</span>
        </div>
        <div class="dash-stat-icon dash-stat-icon--blue">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        </div>
      </div>
      <div class="dash-stat-card">
        <div class="dash-stat-info">
          <span class="dash-stat-label">Suivis ce mois</span>
          <span class="dash-stat-value">{{ dashboard?.stats?.month_follow_ups ?? '–' }}</span>
        </div>
        <div class="dash-stat-icon dash-stat-icon--green">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
        </div>
      </div>
    </div>

    <!-- Actions Bar -->
    <div class="dash-actions-bar">
      <div class="dash-search-pro">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input v-model="searchPro" type="text" placeholder="Rechercher par numéro de dossier ou nom..." @keyup.enter="applySearch" />
      </div>
      <NuxtLink to="/pro/nouveau-dossier" class="dash-btn-new-dossier">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        Nouveau dossier
      </NuxtLink>
    </div>

    <!-- Recent Patients -->
    <div class="dash-section">
      <h2 class="dash-section-title">Patientes récentes</h2>
      <div class="dash-patient-list">
        <NuxtLink v-for="p in recentPatients" :key="p.id" :to="`/pro/dossier/${p.id}`" class="dash-patient-card">
          <div class="dash-patient-main">
            <div class="dash-avatar dash-avatar--patient">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </div>
            <div class="dash-patient-info">
              <div class="dash-patient-name-row">
                <strong>{{ p.first_name }} {{ p.last_name }}</strong>
                <span>{{ p.age != null ? p.age + ' ans' : '—' }} • {{ p.semaines_amenorrhee != null ? p.semaines_amenorrhee + ' SA' : '—' }}</span>
              </div>
              <div class="dash-patient-id">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                {{ p.dossier_number }}
              </div>
              <div class="dash-patient-visit-details">
                <span class="dash-visit-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  Dernière visite: {{ p.last_visit || '—' }}
                </span>
                <span class="dash-visit-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  Prochain RDV: {{ p.next_rdv || '—' }}
                </span>
              </div>
            </div>
          </div>
          <div class="dash-patient-status">
            <span class="dash-status-pill" :class="statusPillClass(p.status)">{{ statusLabel(p.status) }}</span>
          </div>
        </NuxtLink>
      </div>
      <p v-if="!loading && !recentPatients.length" class="dash-no-rdv">Aucune patiente.</p>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const api = useApi()
const dashboard = ref(null)
const loading = ref(true)
const searchPro = ref('')

const recentPatients = computed(() => dashboard.value?.recent_patients ?? [])

function statusLabel(s) {
  if (s === 'a_surveiller') return 'À surveiller'
  if (s === 'urgent') return 'Urgent'
  return 'Normal'
}

function statusPillClass(s) {
  if (s === 'a_surveiller') return 'dash-status-pill--warning'
  if (s === 'urgent') return 'dash-status-pill--urgent'
  return 'dash-status-pill--normal'
}

function applySearch() {
  if (searchPro.value.trim()) navigateTo({ path: '/pro/dossiers', query: { search: searchPro.value } })
}

onMounted(async () => {
  if (!api.getToken()) {
    await navigateTo('/pro/signin')
    return
  }
  try {
    const data = await api.get<{ stats: unknown; recent_patients: unknown[] }>('pro/dashboard')
    dashboard.value = data
  } catch {
    await navigateTo('/pro/signin')
  } finally {
    loading.value = false
  }
})
</script>
