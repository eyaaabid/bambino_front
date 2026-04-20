<template>
  <div class="fm-root-maman">
    <header class="fm-header-maman">
      <div class="fm-header-inner">
        <NuxtLink to="/maman" class="fm-brand-maman">
          <div class="fm-brand-mark-maman">
            <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path d="M16 28s-12-7.2-12-15C4 8.4 7.6 5 12 5c2.4 0 4 1.2 4 1.2S17.6 5 20 5c4.4 0 8 3.4 8 8 0 7.8-12 15-12 15z" fill="white" />
            </svg>
          </div>
          <span class="fm-brand-title-maman">Bambino</span>
        </NuxtLink>

        <div class="fm-header-actions">
          <button type="button" class="fm-header-icon-btn" aria-label="Notifications">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            <span class="fm-notif-dot">{{ notifCount }}</span>
          </button>

          <div class="fm-header-user">
            <div class="fm-header-avatar-maman">{{ userInitials }}</div>
            <div class="fm-header-user-text">
              <span class="fm-header-user-name">{{ displayName }}</span>
              <span class="fm-header-user-detail">{{ userDetail }}</span>
            </div>
          </div>

          <button type="button" class="fm-header-icon-btn" aria-label="Déconnexion" @click="handleLogout">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          </button>
        </div>
      </div>
    </header>

    <div class="fm-maman-row">
      <aside class="fm-maman-sidebar" aria-label="Navigation principale">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="fm-maman-nav-link"
          :class="{ 'is-active': isNavActive(item.to) }"
        >
          <span class="fm-inline-svg" v-html="item.icon" /><span class="fm-maman-nav-label">{{ item.label }}</span>
        </NuxtLink>
      </aside>

      <main class="fm-maman-main">
        <slot />
      </main>
    </div>

    <nav class="fm-maman-mobile-nav" aria-label="Navigation mobile">
      <div class="fm-maman-mobile-nav-inner">
        <NuxtLink
          v-for="item in navItems"
          :key="'m-' + item.to"
          :to="item.to"
          class="fm-maman-mobile-link"
          :class="{ 'is-active': isNavActive(item.to) }"
        >
          <span class="fm-inline-svg" v-html="item.iconMobile" /><span class="fm-maman-nav-label fm-maman-nav-label--mobile">{{ item.shortLabel }}</span>
        </NuxtLink>
      </div>
    </nav>
  </div>
</template>

<script setup>
definePageMeta({ layout: false })

const auth = useAuth()
const route = useRoute()

const notifCount = 3

const navItems = [
  {
    to: '/maman',
    label: 'Accueil',
    shortLabel: 'Accueil',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    iconMobile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
  },
  {
    to: '/maman/rendez-vous',
    label: 'Rendez-vous',
    shortLabel: 'RDV',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    iconMobile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  },
  {
    to: '/maman/dossier-medical',
    label: 'Dossier Médical',
    shortLabel: 'Dossier',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    iconMobile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',
  },
  {
    to: '/maman/surveillance-grossesse',
    label: 'Surveillance Grossesse',
    shortLabel: 'Suivi',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
    iconMobile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
  },
  {
    to: '/maman/accouchement',
    label: 'Accouchement',
    shortLabel: 'Naissance',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/></svg>',
    iconMobile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/></svg>',
  },
  {
    to: '/maman/vaccination',
    label: 'Vaccination',
    shortLabel: 'Vaccins',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 2 4 4"/><path d="m17 7 3-3"/><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"/><path d="m9 11 4 4"/><path d="m5 16-4 4"/><path d="m14 4 6 6"/></svg>',
    iconMobile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 2 4 4"/><path d="m17 7 3-3"/><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"/></svg>',
  },
  {
    to: '/maman/chat',
    label: 'Chat',
    shortLabel: 'Chat',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    iconMobile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  },
  {
    to: '/maman/guide',
    label: 'Guide',
    shortLabel: 'Guide',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    iconMobile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
  },
]

function isNavActive(to) {
  const p = route.path.replace(/\/$/, '') || '/'
  const t = to.replace(/\/$/, '') || '/'
  if (t === '/maman') return p === '/maman'
  return p === t || p.startsWith(`${t}/`)
}

const userDetail = computed(() => {
  const p = auth.user.value?.patient
  if (p?.semaines_amenorrhee != null) return `${p.semaines_amenorrhee} semaines`
  return ''
})

const displayName = computed(() => {
  const u = auth.user.value
  if (!u) return '…'
  const n = [u.first_name, u.last_name].filter(Boolean).join(' ')
  return n || u.name || '…'
})

const userInitials = computed(() => {
  const u = auth.user.value
  if (!u) return '?'
  const a = u.first_name?.charAt(0) || u.name?.charAt(0) || ''
  const b = u.last_name?.charAt(0) || ''
  return (a + b).toUpperCase() || '?'
})

async function handleLogout() {
  await auth.logout()
  await navigateTo('/maman/signin')
}

onMounted(() => {
  auth.fetchUser().catch(() => {})
})
</script>
