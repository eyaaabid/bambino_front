<template>
  <div class="fm-root-pro">
    <header class="fm-header-pro">
      <div class="fm-header-inner">
        <NuxtLink to="/pro" class="fm-brand-pro">
          <div class="fm-brand-mark-pro">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </div>
          <div class="fm-brand-text-pro">
            <span class="fm-brand-title-pro">Bambino</span>
            <span class="fm-brand-sub-pro">Espace Personnel de Santé</span>
          </div>
        </NuxtLink>

        <div class="fm-header-actions">
          <button type="button" class="fm-header-icon-btn fm-header-icon-btn-pro" aria-label="Notifications">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            <span class="fm-notif-dot">{{ notifCount }}</span>
          </button>

          <div class="fm-header-user fm-header-user-pro">
            <div class="fm-header-avatar-pro">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <div class="fm-header-user-text">
              <span class="fm-header-user-name">{{ displayName }}</span>
              <span class="fm-header-user-detail">{{ establishmentLine }}</span>
            </div>
          </div>

          <button type="button" class="fm-header-icon-btn fm-header-icon-btn-pro" aria-label="Déconnexion" @click="handleLogout">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          </button>
        </div>
      </div>
    </header>

    <div class="fm-pro-row">
      <aside class="fm-pro-sidebar" aria-label="Navigation professionnelle">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="fm-pro-nav-link"
          :class="{ 'is-active': isNavActive(item.to) }"
        >
          <span class="fm-inline-svg" v-html="item.icon" /><span class="fm-pro-nav-label">{{ item.label }}</span>
        </NuxtLink>
      </aside>

      <main class="fm-pro-main">
        <slot />
      </main>
    </div>

    <nav class="fm-pro-mobile-nav" aria-label="Navigation mobile">
      <div class="fm-pro-mobile-nav-inner">
        <NuxtLink
          v-for="item in navItems"
          :key="'p-' + item.to"
          :to="item.to"
          class="fm-pro-mobile-link"
          :class="{ 'is-active': isNavActive(item.to) }"
        >
          <span class="fm-inline-svg" v-html="item.iconMobile" /><span class="fm-pro-nav-label fm-pro-nav-label--mobile">{{ item.shortLabel }}</span>
        </NuxtLink>
      </div>
    </nav>
  </div>
</template>

<script setup>
definePageMeta({ layout: false })

const auth = useAuth()
const route = useRoute()

const notifCount = 5

const navItems = [
  {
    to: '/pro',
    label: 'Tableau de bord',
    shortLabel: 'Accueil',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    iconMobile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  },
  {
    to: '/pro/dossiers',
    label: 'Tous les Dossiers',
    shortLabel: 'Dossiers',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    iconMobile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>',
  },
  {
    to: '/pro/messages',
    label: 'Messages',
    shortLabel: 'Messages',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    iconMobile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  },
  {
    to: '/pro/profil',
    label: 'Mon établissement',
    shortLabel: 'Profil',
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    iconMobile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  },
]

function isNavActive(to) {
  const p = route.path.replace(/\/$/, '') || '/'
  const t = to.replace(/\/$/, '') || '/'
  if (t === '/pro') return p === '/pro'
  if (t === '/pro/dossiers') return p === t || p.startsWith(`${t}/`) || p.startsWith('/pro/dossier/')
  return p === t || p.startsWith(`${t}/`)
}

const displayName = computed(() => {
  const u = auth.user.value
  if (!u) return '…'
  if (u.first_name || u.last_name) return [u.first_name, u.last_name].filter(Boolean).join(' ')
  return u.name
})

const establishmentLine = computed(() => {
  const u = auth.user.value
  if (!u?.hospital?.name && !u?.service?.name) return 'Personnel de santé'
  const parts = [u.hospital?.name, u.service?.name].filter(Boolean)
  return parts.join(' — ') || 'Personnel de santé'
})

async function handleLogout() {
  await auth.logout()
  await navigateTo('/pro/signin')
}

onMounted(() => {
  auth.fetchUser().catch(() => {})
})
</script>
