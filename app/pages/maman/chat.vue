<template>
  <NuxtLayout name="dashboard">
    <div class="dash-welcome dash-welcome--chat">
      <div class="dash-welcome-text">
        <h1>Chat Médical</h1>
        <p>Communication sécurisée avec votre équipe médicale</p>
      </div>
      <div class="dash-welcome-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
      </div>
    </div>

    <div class="dash-emergency-box">
      <div class="dash-emergency-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
      </div>
      <div class="dash-emergency-content">
        <strong>En cas d'urgence</strong>
        <p>Si vous ressentez des douleurs importantes, saignements, contractions régulières ou autres symptômes graves, appelez immédiatement le 15 ou rendez-vous aux urgences.</p>
      </div>
    </div>

    <div class="dash-chat-container">
      <div class="dash-chat-header">
        <div class="dash-chat-doctorinfo">
          <div class="dash-avatar-circle">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </div>
          <div class="dash-chat-doctor-detail">
            <strong>Équipe médicale</strong>
            <span class="dash-online-status">Réponse sous 24-48h</span>
          </div>
        </div>
      </div>

      <div ref="messagesEl" class="dash-chat-messages">
        <div
          v-for="m in messages"
          :key="m.id"
          class="dash-message-group"
          :class="{ 'dash-message-group--self': m.is_from_me }"
        >
          <div class="dash-message-bubble">
            <p>{{ m.body }}</p>
            <span class="dash-message-time">{{ timeLabel(m.created_at) }}</span>
          </div>
          <span class="dash-message-author">{{ m.is_from_me ? (auth.user?.first_name || 'Vous') : m.sender_name }}</span>
        </div>
        <p v-if="!loading && !messages.length" class="dash-no-rdv">Aucun message. Envoyez un message pour commencer.</p>
      </div>

      <div class="dash-chat-footer">
        <div class="dash-chat-input-wrapper">
          <textarea
            v-model="newMessage"
            class="dash-chat-textarea"
            placeholder="Tapez votre message..."
            rows="2"
            @keydown.enter.exact.prevent="sendMessage"
          />
          <button class="dash-chat-send" type="button" :disabled="sending || !newMessage.trim()" @click="sendMessage">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polyline points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
        </div>
        <span class="dash-chat-hint">Appuyez sur Entrée pour envoyer</span>
      </div>
    </div>

    <div class="dash-section dash-quick-responses-section">
      <h3>Réponses rapides</h3>
      <div class="dash-quick-responses">
        <button v-for="text in quickReplies" :key="text" class="dash-btn-quick" @click="newMessage = text">{{ text }}</button>
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const api = useApi()
const auth = useAuth()
const messages = ref([])
const newMessage = ref('')
const loading = ref(true)
const sending = ref(false)
const messagesEl = ref(null)

const quickReplies = ['J\'ai une question', 'Tout va bien', 'J\'ai besoin d\'un conseil', 'Merci pour votre réponse']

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

async function loadMessages() {
  try {
    const data = await api.get<{ messages: unknown[] }>('maman/messages')
    messages.value = data.messages || []
    nextTick(() => {
      if (messagesEl.value) messagesEl.value.scrollTop = messagesEl.value.scrollHeight
    })
  } catch {
    messages.value = []
  } finally {
    loading.value = false
  }
}

async function sendMessage() {
  const body = newMessage.value.trim()
  if (!body || sending.value) return
  sending.value = true
  newMessage.value = ''
  try {
    const res = await api.post<{ data: { id: number; body: string; created_at: string } }>('maman/messages', { body })
    messages.value.push({
      id: res.data.id,
      body: res.data.body,
      is_from_me: true,
      sender_name: auth.user?.first_name || 'Vous',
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
    await navigateTo('/maman/signin')
    return
  }
  await loadMessages()
})
</script>
