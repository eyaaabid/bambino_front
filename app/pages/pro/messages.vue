<template>
  <NuxtLayout name="pro-dashboard">
    <div class="dash-welcome dash-welcome--messages">
      <div class="dash-welcome-text">
        <h1>Messages Patientes</h1>
        <p>Communication avec vos patientes</p>
      </div>
      <div class="dash-welcome-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
      </div>
    </div>

    <div class="pro-msg-container">
      <aside class="pro-msg-sidebar">
        <div class="pro-msg-search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input v-model="searchConv" type="text" placeholder="Rechercher..." />
        </div>
        <div class="pro-msg-list">
          <div
            v-for="conv in filteredConversations"
            :key="conv.patient_id"
            class="pro-msg-item"
            :class="{ active: selectedPatientId === conv.patient_id }"
            @click="selectConversation(conv)"
          >
            <div class="pro-avatar pro-avatar--pink">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </div>
            <div class="pro-msg-item-info">
              <div class="pro-msg-item-header">
                <strong>{{ conv.first_name }} {{ conv.last_name }}</strong>
                <span class="time">{{ timeLabel(conv.last_message?.created_at) }}</span>
              </div>
              <p class="subtitle">{{ conv.dossier_number }} • {{ conv.semaines_amenorrhee != null ? conv.semaines_amenorrhee + ' SA' : '—' }}</p>
              <p class="snippet">{{ conv.last_message?.body || 'Aucun message' }}</p>
            </div>
            <div v-if="conv.unread_count > 0" class="pro-unread-badge">{{ conv.unread_count }}</div>
          </div>
        </div>
        <p v-if="!loading && !conversations.length" class="dash-no-rdv">Aucune patiente enregistrée.</p>
      </aside>

      <main class="pro-chat-area">
        <header v-if="currentPatient" class="pro-chat-header">
          <div class="pro-chat-header-avatar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
          </div>
          <div class="pro-chat-header-info">
            <h3>{{ currentPatient.first_name }} {{ currentPatient.last_name }}</h3>
            <p>{{ currentPatient.dossier_number }} • {{ currentPatient.semaines_amenorrhee != null ? currentPatient.semaines_amenorrhee + ' semaines' : '—' }}</p>
          </div>
        </header>

        <div ref="messagesEl" class="pro-chat-messages">
          <div
            v-for="m in messages"
            :key="m.id"
            class="pro-msg"
            :class="m.is_staff ? 'pro-msg--patient' : 'pro-msg--doctor'"
          >
            <div class="pro-msg-bubble">
              {{ m.body }}
              <span class="pro-msg-time">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                {{ timeLabel(m.created_at) }}
              </span>
            </div>
            <span class="pro-sender-name">{{ m.sender_name }}</span>
          </div>
          <p v-if="currentPatient && !loadingMessages && !messages.length" class="dash-no-rdv">Aucun message.</p>
        </div>

        <footer v-if="currentPatient" class="pro-chat-footer">
          <div class="pro-input-wrapper">
            <textarea
              v-model="newMessage"
              placeholder="Tapez votre message..."
              rows="2"
              @keydown.enter.exact.prevent="sendMessage"
            />
            <button class="pro-btn-send" type="button" :disabled="sending || !newMessage.trim()" @click="sendMessage">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </div>
          <p class="pro-chat-hint">Appuyez sur Entrée pour envoyer</p>
        </footer>
      </main>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const api = useApi()
const conversations = ref([])
const messages = ref([])
const selectedPatientId = ref(null)
const currentPatient = ref(null)
const newMessage = ref('')
const loading = ref(true)
const loadingMessages = ref(false)
const sending = ref(false)
const searchConv = ref('')
const messagesEl = ref(null)

const filteredConversations = computed(() => {
  const q = searchConv.value.trim().toLowerCase()
  if (!q) return conversations.value
  return conversations.value.filter(
    c =>
      (c.first_name && c.first_name.toLowerCase().includes(q)) ||
      (c.last_name && c.last_name.toLowerCase().includes(q)) ||
      (c.dossier_number && c.dossier_number.toLowerCase().includes(q))
  )
})

function timeLabel(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  const now = new Date()
  const diff = (now - d) / 86400000
  if (diff < 1) return d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
  if (diff < 2) return 'Hier'
  if (diff < 7) return `Il y a ${Math.floor(diff)} jours`
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
}

async function selectConversation(conv) {
  selectedPatientId.value = conv.patient_id
  currentPatient.value = {
    patient_id: conv.patient_id,
    first_name: conv.first_name,
    last_name: conv.last_name,
    dossier_number: conv.dossier_number,
    semaines_amenorrhee: conv.semaines_amenorrhee,
  }
  messages.value = []
  loadingMessages.value = true
  try {
    const data = await api.get<{ messages: unknown[] }>(`pro/patients/${conv.patient_id}/messages`)
    messages.value = data.messages || []
    nextTick(() => {
      if (messagesEl.value) messagesEl.value.scrollTop = messagesEl.value.scrollHeight
    })
    const idx = conversations.value.findIndex(c => c.patient_id === conv.patient_id)
    if (idx >= 0) conversations.value[idx].unread_count = 0
  } finally {
    loadingMessages.value = false
  }
}

async function sendMessage() {
  if (!currentPatient.value || !newMessage.value.trim() || sending.value) return
  const body = newMessage.value.trim()
  newMessage.value = ''
  sending.value = true
  try {
    const res = await api.post<{ data: { id: number; body: string; created_at: string } }>(
      `pro/patients/${currentPatient.value.patient_id}/messages`,
      { body }
    )
    messages.value.push({
      id: res.data.id,
      body: res.data.body,
      is_staff: true,
      sender_name: 'Vous',
      created_at: res.data.created_at,
    })
    nextTick(() => {
      if (messagesEl.value) messagesEl.value.scrollTop = messagesEl.value.scrollHeight
    })
  } catch {
    newMessage.value = body
  } finally {
    sending.value = false
  }
}

onMounted(async () => {
  if (!api.getToken()) {
    await navigateTo('/pro/signin')
    return
  }
  try {
    const data = await api.get<{ conversations: unknown[] }>('pro/messages')
    conversations.value = data.conversations || []
    if (conversations.value.length && !selectedPatientId.value) {
      selectConversation(conversations.value[0])
    }
  } catch {
    conversations.value = []
  } finally {
    loading.value = false
  }
})
</script>
