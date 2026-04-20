<template>
  <NuxtLayout name="pro-dashboard">
    <div class="dash-welcome dash-welcome--dossiers">
      <div class="dash-welcome-text">
        <h1>Tous les Dossiers</h1>
        <p>{{ stats?.total ?? 0 }} dossiers de patientes</p>
      </div>
      <div class="dash-welcome-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
      </div>
    </div>

    <div class="dash-actions-bar dash-actions-bar--filter">
      <div class="dash-search-pro">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input v-model="search" type="text" placeholder="Rechercher par numéro de dossier ou nom..." @keyup.enter="fetchPatients" />
      </div>
      <div class="dash-filter-dropdowns">
        <div class="dash-select-wrapper">
          <select v-model="statusFilter">
            <option value="">Tous les statuts</option>
            <option value="normal">Normal</option>
            <option value="a_surveiller">À surveiller</option>
            <option value="urgent">Urgent</option>
          </select>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
        <div class="dash-select-wrapper">
          <select v-model="trimestreFilter">
            <option value="">Tous les trimestres</option>
            <option value="1">1er trimestre</option>
            <option value="2">2e trimestre</option>
            <option value="3">3e trimestre</option>
          </select>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
      </div>
      <NuxtLink to="/pro/nouveau-dossier" class="dash-btn-new-dossier">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        Nouveau dossier
      </NuxtLink>
    </div>

    <div class="dash-section dash-section--all-patients">
      <div class="dash-patient-list">
        <NuxtLink v-for="p in patients" :key="p.id" :to="`/pro/dossier/${p.id}`" class="dash-patient-card dash-patient-card--full">
          <div class="dash-patient-main">
            <div class="dash-avatar dash-avatar--patient">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </div>
            <div class="dash-patient-info">
              <div class="dash-patient-name-row">
                <strong>{{ p.first_name }} {{ p.last_name }}</strong>
                <span>{{ p.age != null ? p.age + ' ans' : '—' }} • {{ p.semaines_amenorrhee != null ? p.semaines_amenorrhee + ' SA' : '—' }}</span>
                <span v-if="p.trimestre" class="dash-trimester-badge">{{ p.trimestre }}er trimestre</span>
              </div>
              <div class="dash-patient-id">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                {{ p.dossier_number }}
              </div>
              <div class="dash-patient-visit-details">
                <span class="dash-visit-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  Dernière visite: {{ formatDate(p.last_visit) }}
                </span>
                <span class="dash-visit-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  Prochain RDV: {{ formatDate(p.next_rdv) }}
                </span>
              </div>
            </div>
          </div>
          <div class="dash-patient-status">
            <span class="dash-status-pill" :class="statusPillClass(p.status)">{{ statusLabel(p.status) }}</span>
          </div>
        </NuxtLink>
      </div>
      <p v-if="!loading && !patients.length" class="dash-no-rdv">Aucun dossier.</p>
    </div>

    <div class="dash-summary-footer">
      <div class="summary-card">
        <span class="count green">{{ stats?.normal ?? 0 }}</span>
        <span class="label">Suivis normaux</span>
      </div>
      <div class="summary-card">
        <span class="count orange">{{ stats?.a_surveiller ?? 0 }}</span>
        <span class="label">À surveiller</span>
      </div>
      <div class="summary-card">
        <span class="count red">{{ stats?.urgent ?? 0 }}</span>
        <span class="label">Urgents</span>
      </div>
      <div class="summary-card">
        <span class="count blue">{{ stats?.total ?? 0 }}</span>
        <span class="label">Total dossiers</span>
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const route = useRoute()
const api = useApi()
const patients = ref([])
const stats = ref(null)
const loading = ref(true)
const search = ref('')
const statusFilter = ref('')
const trimestreFilter = ref('')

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

function formatDate(d) {
  if (!d) return '—'
  if (d.includes('-')) {
    const [y, m, day] = d.split('-')
    return `${day}/${m}/${y}`
  }
  return d
}

async function fetchPatients() {
  loading.value = true
  try {
    const query = {} as Record<string, string>
    if (search.value.trim()) query.search = search.value.trim()
    if (statusFilter.value) query.status = statusFilter.value
    if (trimestreFilter.value) query.trimestre = trimestreFilter.value
    const data = await api.get<{ data: unknown[]; stats: unknown }>('pro/patients', query)
    patients.value = data.data || []
    stats.value = data.stats || null
  } catch {
    patients.value = []
  } finally {
    loading.value = false
  }
}

watch([statusFilter, trimestreFilter], () => fetchPatients())

onMounted(async () => {
  if (!api.getToken()) {
    await navigateTo('/pro/signin')
    return
  }
  search.value = (route.query.search as string) || ''
  await fetchPatients()
})
</script>
