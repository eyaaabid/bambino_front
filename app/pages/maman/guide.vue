<template>
  <NuxtLayout name="dashboard">
    <div class="dash-welcome dash-welcome--guide">
      <div class="dash-welcome-text">
        <h1>Guide des Complications</h1>
        <p>Identifiez les signes et sachez comment réagir</p>
      </div>
      <div class="dash-welcome-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      </div>
    </div>

    <div class="dash-emergency-hotline">
      <div class="dash-hotline-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l2.25-2.25a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
      </div>
      <div class="dash-hotline-text">
        <h2>Numéro d'urgence : 15</h2>
        <p>En cas de situation grave, n'hésitez jamais à appeler le SAMU</p>
      </div>
    </div>

    <div class="dash-guide-filter-container">
      <div class="dash-guide-search">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input v-model="search" type="text" placeholder="Rechercher un symptôme ou une complication..." />
      </div>
      <div class="dash-guide-tabs">
        <button class="dash-guide-tab" :class="{ active: severityFilter === '' }" @click="severityFilter = ''">Toutes</button>
        <button class="dash-guide-tab" :class="{ active: severityFilter === 'urgent' }" @click="severityFilter = 'urgent'">Urgences</button>
        <button class="dash-guide-tab" :class="{ active: severityFilter === 'high' }" @click="severityFilter = 'high'">Grave</button>
        <button class="dash-guide-tab" :class="{ active: severityFilter === 'moderate' }" @click="severityFilter = 'moderate'">À surveiller</button>
      </div>
    </div>

    <div class="dash-guide-list">
      <div
        v-for="c in filteredComplications"
        :key="c.id"
        class="dash-guide-item"
        :class="{ open: expandedSlug === c.slug }"
      >
        <div class="dash-guide-header" @click="expandedSlug = expandedSlug === c.slug ? null : c.slug">
          <div class="dash-guide-icon-box" :class="severityClass(c.severity)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div class="dash-guide-title">
            <h3>{{ c.title }}</h3>
            <span class="dash-guide-badge" :class="severityBadgeClass(c.severity)">{{ severityLabel(c.severity) }}</span>
          </div>
          <div class="dash-guide-arrow">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline :points="expandedSlug === c.slug ? '18 15 12 9 6 15' : '6 9 12 15 18 9'"/></svg>
          </div>
        </div>
        <div v-show="expandedSlug === c.slug" class="dash-guide-detail">
          <p v-if="c.description" class="dash-guide-desc">{{ c.description }}</p>
          <div v-if="c.symptoms" class="dash-guide-block">
            <h4>Signes et symptômes</h4>
            <p>{{ c.symptoms }}</p>
          </div>
          <div v-if="c.actions" class="dash-guide-block dash-guide-actions">
            <h4>Actions à prendre</h4>
            <p>{{ c.actions }}</p>
          </div>
        </div>
      </div>
    </div>
    <p v-if="!loading && !filteredComplications.length" class="dash-no-rdv">Aucune complication trouvée.</p>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const api = useApi()
const complications = ref([])
const loading = ref(true)
const search = ref('')
const severityFilter = ref('')
const expandedSlug = ref(null)

const filteredComplications = computed(() => {
  let list = complications.value
  const q = search.value.trim().toLowerCase()
  if (q) {
    list = list.filter(c =>
      (c.title && c.title.toLowerCase().includes(q)) ||
      (c.description && c.description.toLowerCase().includes(q)) ||
      (c.symptoms && c.symptoms.toLowerCase().includes(q))
    )
  }
  if (severityFilter.value) {
    list = list.filter(c => c.severity === severityFilter.value)
  }
  return list
})

function severityClass(s) {
  if (s === 'urgent') return 'dash-guide-icon-box--urgency'
  if (s === 'high') return 'dash-guide-icon-box--urgency'
  if (s === 'moderate') return 'dash-guide-icon-box--warning'
  return 'dash-guide-icon-box--info'
}

function severityBadgeClass(s) {
  if (s === 'urgent' || s === 'high') return 'dash-guide-badge--urgency'
  if (s === 'moderate') return 'dash-guide-badge--warning'
  return 'dash-guide-badge--info'
}

function severityLabel(s) {
  if (s === 'urgent') return 'Urgence'
  if (s === 'high') return 'Grave'
  if (s === 'moderate') return 'À surveiller'
  return 'Information'
}

onMounted(async () => {
  if (!api.getToken()) {
    await navigateTo('/maman/signin')
    return
  }
  try {
    const data = await api.get<{ data: unknown[] }>('complications')
    complications.value = data.data || []
    if (complications.value.length) expandedSlug.value = complications.value[0].slug
  } catch {
    complications.value = []
  } finally {
    loading.value = false
  }
})
</script>
