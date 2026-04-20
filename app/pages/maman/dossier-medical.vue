<template>
  <NuxtLayout name="dashboard">
    <div class="dash-welcome dash-welcome--medical">
      <div class="dash-welcome-text">
        <h1>Dossier Médical</h1>
        <p>Historique complet de votre suivi de grossesse</p>
      </div>
      <div class="dash-welcome-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
      </div>
    </div>

    <div v-if="loading" class="dash-no-rdv">Chargement...</div>
    <template v-else-if="patient">
      <div class="dash-section">
        <div class="dash-card dash-card--info">
          <div class="dash-card-header">
            <div class="dash-card-icon dash-card-icon--violet-soft">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </div>
            <h2>Informations personnelles</h2>
          </div>
          <div class="dash-info-grid">
            <div class="dash-info-item">
              <span class="dash-info-label">Âge</span>
              <span class="dash-info-value">{{ patient.age != null ? patient.age + ' ans' : '—' }}</span>
            </div>
            <div class="dash-info-item">
              <span class="dash-info-label">Groupe sanguin</span>
              <span class="dash-info-value">{{ patient.blood_group || '—' }}</span>
            </div>
            <div class="dash-info-item">
              <span class="dash-info-label">Allergies</span>
              <span class="dash-info-value">{{ patient.allergies || 'Aucune connue' }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="dash-antecedents-grid">
        <p v-if="saveMessage" class="dash-antecedent-banner">{{ saveMessage }}</p>
        <div class="dash-card">
          <div class="dash-card-header dash-card-header--with-action">
            <div class="dash-antecedent-card-title">
              <div class="dash-card-icon dash-card-icon--rose-soft">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              </div>
              <h2>Antécédents familiaux</h2>
            </div>
            <button
              v-if="editing !== 'fam'"
              type="button"
              class="dash-antecedent-edit-btn"
              :disabled="saving || (editing != null && editing !== 'fam')"
              @click="startEdit('fam')"
            >
              Modifier
            </button>
          </div>
          <template v-if="editing === 'fam'">
            <div class="dash-antecedent-edit">
              <p class="dash-antecedent-edit-hint">Ajoutez une ligne par information (titre libre + détail). Votre équipe médicale pourra les consulter.</p>
              <div v-for="(row, idx) in rowsDraft" :key="idx" class="dash-antecedent-edit-row">
                <input v-model="row.key" type="text" placeholder="Ex. Diabète" />
                <input v-model="row.value" type="text" placeholder="Ex. Oui / Non / Précisions" />
                <button type="button" class="dash-antecedent-edit-remove" :aria-label="'Supprimer la ligne ' + (idx + 1)" @click="removeRow(idx)">×</button>
              </div>
              <button type="button" class="dash-antecedent-edit-add" @click="rowsDraft.push({ key: '', value: '' })">+ Ajouter une ligne</button>
              <div class="dash-antecedent-edit-actions">
                <button type="button" class="dash-antecedent-btn-cancel" :disabled="saving" @click="cancelEdit">Annuler</button>
                <button type="button" class="dash-antecedent-btn-save" :disabled="saving" @click="saveSection('fam')">
                  {{ saving ? 'Enregistrement…' : 'Enregistrer' }}
                </button>
              </div>
              <p v-if="editError" class="dash-antecedent-msg dash-antecedent-msg--err">{{ editError }}</p>
            </div>
          </template>
          <template v-else>
            <div v-if="antecedentsFamiliaux.length" class="dash-antecedent-item" v-for="(item, i) in antecedentsFamiliaux" :key="i">
              <strong>{{ item.title || 'Item' }}</strong>
              <p>{{ item.detail || '' }}</p>
            </div>
            <p v-else class="dash-info-value">Aucun renseigné</p>
          </template>
        </div>
        <div class="dash-card">
          <div class="dash-card-header dash-card-header--with-action">
            <div class="dash-antecedent-card-title">
              <div class="dash-card-icon dash-card-icon--blue-soft">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
              </div>
              <h2>Antécédents médicaux</h2>
            </div>
            <button
              v-if="editing !== 'med'"
              type="button"
              class="dash-antecedent-edit-btn"
              :disabled="saving || (editing != null && editing !== 'med')"
              @click="startEdit('med')"
            >
              Modifier
            </button>
          </div>
          <template v-if="editing === 'med'">
            <div class="dash-antecedent-edit">
              <p class="dash-antecedent-edit-hint">Opérations, maladies chroniques, traitements en cours, etc.</p>
              <div v-for="(row, idx) in rowsDraft" :key="idx" class="dash-antecedent-edit-row">
                <input v-model="row.key" type="text" placeholder="Ex. Chirurgies" />
                <input v-model="row.value" type="text" placeholder="Ex. Appendicectomie 2018" />
                <button type="button" class="dash-antecedent-edit-remove" :aria-label="'Supprimer la ligne ' + (idx + 1)" @click="removeRow(idx)">×</button>
              </div>
              <button type="button" class="dash-antecedent-edit-add" @click="rowsDraft.push({ key: '', value: '' })">+ Ajouter une ligne</button>
              <div class="dash-antecedent-edit-actions">
                <button type="button" class="dash-antecedent-btn-cancel" :disabled="saving" @click="cancelEdit">Annuler</button>
                <button type="button" class="dash-antecedent-btn-save" :disabled="saving" @click="saveSection('med')">
                  {{ saving ? 'Enregistrement…' : 'Enregistrer' }}
                </button>
              </div>
              <p v-if="editError" class="dash-antecedent-msg dash-antecedent-msg--err">{{ editError }}</p>
            </div>
          </template>
          <template v-else>
            <div v-if="antecedentsMedicaux.length" class="dash-antecedent-item" v-for="(item, i) in antecedentsMedicaux" :key="i">
              <strong>{{ item.title || 'Item' }}</strong>
              <p>{{ item.detail || '' }}</p>
            </div>
            <p v-else class="dash-info-value">Aucun renseigné</p>
          </template>
        </div>
        <div class="dash-card">
          <div class="dash-card-header dash-card-header--with-action">
            <div class="dash-antecedent-card-title">
              <div class="dash-card-icon dash-card-icon--violet-soft">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21a9 9 0 0 0 9-9 9 9 0 0 0-9-9 9 9 0 0 0-9 9 9 9 0 0 0 9 9z"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>
              </div>
              <h2>Antécédents gynéco-obstétriques</h2>
            </div>
            <button
              v-if="editing !== 'gyneo'"
              type="button"
              class="dash-antecedent-edit-btn"
              :disabled="saving || (editing != null && editing !== 'gyneo')"
              @click="startEdit('gyneo')"
            >
              Modifier
            </button>
          </div>
          <template v-if="editing === 'gyneo'">
            <div class="dash-antecedent-edit">
              <p class="dash-antecedent-edit-hint">Grossesses précédentes, cycles, contraception, etc.</p>
              <div v-for="(row, idx) in rowsDraft" :key="idx" class="dash-antecedent-edit-row">
                <input v-model="row.key" type="text" placeholder="Ex. Grossesses" />
                <input v-model="row.value" type="text" placeholder="Ex. 2" />
                <button type="button" class="dash-antecedent-edit-remove" :aria-label="'Supprimer la ligne ' + (idx + 1)" @click="removeRow(idx)">×</button>
              </div>
              <button type="button" class="dash-antecedent-edit-add" @click="rowsDraft.push({ key: '', value: '' })">+ Ajouter une ligne</button>
              <div class="dash-antecedent-edit-actions">
                <button type="button" class="dash-antecedent-btn-cancel" :disabled="saving" @click="cancelEdit">Annuler</button>
                <button type="button" class="dash-antecedent-btn-save" :disabled="saving" @click="saveSection('gyneo')">
                  {{ saving ? 'Enregistrement…' : 'Enregistrer' }}
                </button>
              </div>
              <p v-if="editError" class="dash-antecedent-msg dash-antecedent-msg--err">{{ editError }}</p>
            </div>
          </template>
          <template v-else>
            <div v-if="antecedentsGyneo.length" class="dash-antecedent-item" v-for="(item, i) in antecedentsGyneo" :key="i">
              <strong>{{ item.title || 'Item' }}</strong>
              <p>{{ item.detail || '' }}</p>
            </div>
            <p v-else class="dash-info-value">Aucun renseigné</p>
          </template>
        </div>
      </div>

      <div class="dash-section">
        <div class="dash-card-header dash-card-header--section">
          <div class="dash-card-icon dash-card-icon--violet-soft small">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          </div>
          <h2>Historique des consultations et examens</h2>
        </div>
        <div class="dash-medical-history">
          <div
            v-for="c in patient.consultations"
            :key="c.id"
            class="dash-history-card"
            :class="{ open: expandedId === c.id }"
          >
            <div class="dash-history-header" @click="expandedId = expandedId === c.id ? null : c.id">
              <div class="dash-history-date" :class="{ 'dash-history-date--violet': expandedId !== c.id }">
                <span class="dash-history-day">{{ dayFromConsultDate(c.consultation_date) }}</span>
                <span class="dash-history-month">{{ monthFromConsultDate(c.consultation_date) }}</span>
              </div>
              <div class="dash-history-title">
                <h3>{{ c.type || 'Consultation' }}</h3>
                <span>{{ c.result_status || '—' }}</span>
              </div>
              <div class="dash-history-toggle">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline :points="expandedId === c.id ? '18 15 12 9 6 15' : '6 9 12 15 18 9'"/></svg>
              </div>
            </div>
            <div v-show="expandedId === c.id" class="dash-history-content">
              <p v-if="c.summary" class="dash-history-summary">{{ c.summary }}</p>
              <div v-if="c.exam_data && Object.keys(c.exam_data).length" class="dash-history-exams">
                <h4>Examens complémentaires</h4>
                <div v-for="(val, key) in c.exam_data" :key="key" class="dash-exam-row">
                  <div class="dash-exam-info">
                    <strong>{{ formatExamKey(key) }}</strong>
                    <span>{{ val }}</span>
                  </div>
                  <span class="dash-exam-badge dash-exam-badge--normal">{{ c.result_status || 'Normal' }}</span>
                </div>
              </div>
              <div v-if="c.lab_results && Object.keys(c.lab_results).length" class="dash-history-exams">
                <h4>Résultats d'analyses</h4>
                <div v-for="(val, key) in c.lab_results" :key="key" class="dash-exam-row">
                  <div class="dash-exam-info">
                    <strong>{{ formatExamKey(key) }}</strong>
                    <span>{{ val }}</span>
                  </div>
                </div>
              </div>
              <p v-if="c.recommendations" class="dash-history-summary"><strong>Recommandations :</strong> {{ c.recommendations }}</p>
            </div>
          </div>
        </div>
        <p v-if="patient.consultations && !patient.consultations.length" class="dash-no-rdv">Aucune consultation enregistrée.</p>
      </div>
    </template>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

type Section = 'fam' | 'med' | 'gyneo'
type AntRow = { key: string; value: string }

const api = useApi()
const patient = ref<Record<string, unknown> | null>(null)
const loading = ref(true)
const expandedId = ref<string | null>(null)

const editing = ref<Section | null>(null)
const rowsDraft = ref<AntRow[]>([{ key: '', value: '' }])
const saving = ref(false)
const editError = ref('')
const saveMessage = ref('')

function apiField(s: Section): 'antecedents_familiaux' | 'antecedents_medicaux' | 'antecedents_gyneo' {
  if (s === 'fam') return 'antecedents_familiaux'
  if (s === 'med') return 'antecedents_medicaux'
  return 'antecedents_gyneo'
}

function rawAntecedents(pat: Record<string, unknown> | null, s: Section): unknown {
  if (!pat) return undefined
  return pat[apiField(s)]
}

function antecedentsToRows(raw: unknown): AntRow[] {
  if (raw == null) return [{ key: '', value: '' }]
  if (Array.isArray(raw)) {
    if (!raw.length) return [{ key: '', value: '' }]
    return raw.map((item) => {
      if (typeof item === 'string') return { key: '', value: item }
      if (item && typeof item === 'object') {
        const o = item as Record<string, unknown>
        if ('title' in o || 'detail' in o)
          return { key: String(o.title ?? ''), value: String(o.detail ?? '') }
      }
      return { key: '', value: '' }
    })
  }
  if (typeof raw === 'object') {
    const entries = Object.entries(raw as Record<string, unknown>).filter(
      ([k, v]) => String(k).trim() && v != null && String(v).trim() !== '',
    )
    return entries.length ? entries.map(([k, v]) => ({ key: k, value: String(v) })) : [{ key: '', value: '' }]
  }
  return [{ key: '', value: '' }]
}

function rowsToObject(rows: AntRow[]): Record<string, string> {
  const o: Record<string, string> = {}
  for (const r of rows) {
    const k = r.key.trim()
    if (k) o[k] = r.value.trim()
  }
  return o
}

function toAntecedentsList(raw: unknown) {
  if (Array.isArray(raw)) {
    return (raw as unknown[]).map((entry) => {
      if (typeof entry === 'string') return { title: 'Information', detail: entry }
      if (entry && typeof entry === 'object') {
        const o = entry as Record<string, unknown>
        return { title: String(o.title ?? 'Item'), detail: String(o.detail ?? '') }
      }
      return { title: 'Item', detail: '' }
    })
  }
  if (raw && typeof raw === 'object') {
    return Object.entries(raw as Record<string, unknown>).map(([title, detail]) => ({
      title,
      detail: String(detail),
    }))
  }
  return []
}

const antecedentsFamiliaux = computed(() => toAntecedentsList(patient.value?.antecedents_familiaux))
const antecedentsMedicaux = computed(() => toAntecedentsList(patient.value?.antecedents_medicaux))
const antecedentsGyneo = computed(() => toAntecedentsList(patient.value?.antecedents_gyneo))

function startEdit(section: Section) {
  saveMessage.value = ''
  editError.value = ''
  editing.value = section
  rowsDraft.value = antecedentsToRows(rawAntecedents(patient.value, section))
}

function cancelEdit() {
  editing.value = null
  editError.value = ''
  rowsDraft.value = [{ key: '', value: '' }]
}

function removeRow(idx: number) {
  if (rowsDraft.value.length <= 1) {
    rowsDraft.value = [{ key: '', value: '' }]
    return
  }
  rowsDraft.value.splice(idx, 1)
}

async function saveSection(section: Section) {
  editError.value = ''
  saveMessage.value = ''
  saving.value = true
  try {
    const field = apiField(section)
    const payload = { [field]: rowsToObject(rowsDraft.value) }
    const data = await api.put<{ patient: Record<string, unknown> }>('maman/dossier', payload)
    patient.value = data.patient
    editing.value = null
    rowsDraft.value = [{ key: '', value: '' }]
    saveMessage.value = 'Antécédents enregistrés. Votre équipe médicale pourra les consulter.'
    window.setTimeout(() => {
      saveMessage.value = ''
    }, 4000)
  } catch (e: unknown) {
    const err = e as { data?: { message?: string; errors?: Record<string, string[]> } }
    if (err?.data?.errors) {
      editError.value = Object.values(err.data.errors).flat()[0] || 'Erreur de validation.'
    } else {
      editError.value = err?.data?.message || 'Enregistrement impossible. Réessayez.'
    }
  } finally {
    saving.value = false
  }
}

const months = ['janv', 'fév', 'mar', 'avr', 'mai', 'juin', 'juil', 'août', 'sept', 'oct', 'nov', 'déc']

function dayFromConsultDate(d) {
  if (!d) return '–'
  const parts = String(d).split('-')
  return parts[2] || '–'
}

function monthFromConsultDate(d) {
  if (!d) return ''
  const parts = String(d).split('-')
  const n = parseInt(parts[1], 10)
  return months[n - 1] || ''
}

function formatExamKey(key) {
  return key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
}

onMounted(async () => {
  if (!api.getToken()) {
    await navigateTo('/maman/signin')
    return
  }
  try {
    const data = await api.get<{ patient: unknown }>('maman/dossier')
    patient.value = data.patient
    if (patient.value?.consultations?.length) expandedId.value = patient.value.consultations[0].id
  } catch {
    await navigateTo('/maman/signin')
  } finally {
    loading.value = false
  }
})
</script>
