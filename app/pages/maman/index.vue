<template>
  <NuxtLayout name="dashboard">
    <!-- Welcome Banner -->
    <div class="dash-welcome">
      <div class="dash-welcome-text">
        <h1>Bonjour {{ dashboard?.patient?.first_name || user?.first_name || 'Yasmine' }} ! 👋</h1>
        <p v-if="dashboard?.patient?.semaines_amenorrhee != null">Vous êtes à {{ dashboard.patient.semaines_amenorrhee }} semaines de grossesse</p>
        <p v-else>Chargement...</p>
        <span class="dash-welcome-badge">{{ statusLabel }}</span>
      </div>
      <div class="dash-welcome-emoji">🤰</div>
    </div>

    <!-- Stats Cards -->
    <div class="dash-stats">
      <div class="dash-stat-card">
        <div class="dash-stat-icon dash-stat-icon--rose">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
        </div>
        <div class="dash-stat-value">{{ dashboard?.patient?.semaines_amenorrhee ?? '–' }} <small>SA</small></div>
        <div class="dash-stat-label">Semaine de grossesse</div>
      </div>
      <div class="dash-stat-card">
        <div class="dash-stat-icon dash-stat-icon--violet">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        </div>
        <div class="dash-stat-value">{{ nextRdvDays ?? '–' }} <small>jours</small></div>
        <div class="dash-stat-label">Prochain RDV</div>
      </div>
      <div class="dash-stat-card">
        <div class="dash-stat-icon dash-stat-icon--orange">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        </div>
        <div class="dash-stat-value">{{ dashboard?.unread_messages_count ?? 0 }} <small>non lus</small></div>
        <div class="dash-stat-label">Messages</div>
      </div>
    </div>

    <!-- Prochain rendez-vous -->
    <div class="dash-section">
      <div class="dash-section-header">
        <h2>Prochain rendez-vous</h2>
        <NuxtLink to="/maman/rendez-vous" class="dash-see-all">Voir tous</NuxtLink>
      </div>
      <div v-if="dashboard?.next_appointment" class="dash-appointment">
        <div class="dash-appointment-date">
          <span class="dash-appointment-day">{{ nextRdvDay }}</span>
          <span class="dash-appointment-month">{{ nextRdvMonth }}</span>
        </div>
        <div class="dash-appointment-info">
          <strong>{{ dashboard.next_appointment.type }}</strong>
          <div class="dash-appointment-meta">
            <span>⏰ {{ dashboard.next_appointment.time }}</span>
            <span>📍 {{ dashboard.next_appointment.professional_name || 'Consultation' }}</span>
          </div>
        </div>
        <NuxtLink to="/maman/rendez-vous" class="dash-appointment-action">Détails</NuxtLink>
      </div>
      <p v-else class="dash-no-rdv">Aucun rendez-vous à venir.</p>
    </div>

    <!-- Quick Actions -->
    <div class="dash-quick-actions">
      <NuxtLink to="/maman/rendez-vous" class="dash-quick-card dash-quick-card--link">
        <div class="feature-icon feature-icon--rose">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
        </div>
        <h3>Mes rendez-vous</h3>
        <p>Consulter vos RDV passés et futurs</p>
      </NuxtLink>
      <NuxtLink to="/maman/dossier-medical" class="dash-quick-card dash-quick-card--link">
        <div class="feature-icon feature-icon--violet">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
        </div>
        <h3>Dossier médical</h3>
        <p>Accéder à votre historique complet</p>
      </NuxtLink>
      <NuxtLink to="/maman/chat" class="dash-quick-card dash-quick-card--link">
        <div class="feature-icon feature-icon--orange" style="position: relative;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          <span v-if="(dashboard?.unread_messages_count ?? 0) > 0" class="dash-quick-badge">{{ dashboard?.unread_messages_count }}</span>
        </div>
        <h3>Chat médical</h3>
        <p>Contacter votre équipe médicale</p>
      </NuxtLink>
      <NuxtLink to="/maman/surveillance-grossesse" class="dash-quick-card dash-quick-card--link">
        <div class="feature-icon feature-icon--rose">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
        </div>
        <h3>Surveillance grossesse</h3>
        <p>Tableau de suivi prénatal</p>
      </NuxtLink>
      <NuxtLink to="/maman/accouchement" class="dash-quick-card dash-quick-card--link">
        <div class="feature-icon feature-icon--violet">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/></svg>
        </div>
        <h3>Accouchement</h3>
        <p>Informations accouchement et nouveau-né</p>
      </NuxtLink>
      <NuxtLink to="/maman/vaccination" class="dash-quick-card dash-quick-card--link">
        <div class="feature-icon feature-icon--orange">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 2 4 4"/><path d="m17 7 3-3"/><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"/><path d="m9 11 4 4"/><path d="m5 16-4 4"/><path d="m14 4 6 6"/></svg>
        </div>
        <h3>Vaccination</h3>
        <p>Calendrier maman et bébé</p>
      </NuxtLink>
    </div>

    <!-- Activité récente -->
    <div class="dash-section">
      <h2>Activité récente</h2>
      <div class="dash-activity-list">
        <template v-if="dashboard?.recent_activity?.length">
          <div v-for="act in dashboard.recent_activity" :key="act.type + act.date" class="dash-activity-item">
            <div class="dash-activity-icon dash-activity-icon--green">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <div class="dash-activity-info">
              <strong>{{ act.title }}</strong>
              <span>{{ act.description }}</span>
            </div>
            <span class="dash-activity-time">{{ act.date }}</span>
          </div>
        </template>
        <p v-else class="dash-no-rdv">Aucune activité récente.</p>
      </div>
    </div>

    <!-- Alert Banner -->
    <div class="dash-alert-banner">
      <div class="dash-alert-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      </div>
      <div class="dash-alert-content">
        <strong>Connaissez-vous les signes d'alerte ?</strong>
        <p>Consultez notre guide pour savoir quand contacter votre médecin en urgence.</p>
        <NuxtLink to="/maman/guide" class="dash-alert-link">Consulter le guide 💜</NuxtLink>
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const auth = useAuth()
const api = useApi()

const user = computed(() => auth.user.value)

const dashboard = ref<{
  patient?: { first_name?: string; semaines_amenorrhee?: number; status?: string }
  next_appointment?: { date?: string; time?: string; type?: string; professional_name?: string; days_until?: number }
  unread_messages_count?: number
  recent_activity?: { type: string; title: string; description: string; date: string }[]
} | null>(null)

const statusLabel = computed(() => {
  const s = dashboard.value?.patient?.status
  if (s === 'a_surveiller') return '⚠️ À surveiller'
  if (s === 'urgent') return '🔴 Urgent'
  return '✅ Tout se passe bien'
})

const nextRdvDays = computed(() => {
  const d = dashboard.value?.next_appointment?.days_until
  if (d == null) return '–'
  return d
})

const nextRdvDay = computed(() => {
  const d = dashboard.value?.next_appointment?.date
  if (!d) return '–'
  const parts = d.split('/')
  return parts[0] || '–'
})

const nextRdvMonth = computed(() => {
  const d = dashboard.value?.next_appointment?.date
  if (!d) return ''
  const months = ['janv','fév','mar','avr','mai','juin','juil','août','sept','oct','nov','déc']
  const parts = d.split('/')
  const monthNum = parseInt(parts[1], 10)
  return months[monthNum - 1] || ''
})

onMounted(async () => {
  if (!api.getToken()) {
    await navigateTo('/maman/signin')
    return
  }
  try {
    const data = await api.get<typeof dashboard.value>('maman/dashboard')
    dashboard.value = data
  } catch {
    await navigateTo('/maman/signin')
  }
})
</script>
