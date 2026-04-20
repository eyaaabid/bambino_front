<template>
  <NuxtLayout name="pro-dashboard">
    <div class="dash-dossier-patient-flow">
    <!-- Page Header -->
    <div class="dash-page-header">
      <NuxtLink to="/pro" class="dash-back-btn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
      </NuxtLink>
      <div class="dash-page-title-box">
        <h1>Dossier Médical</h1>
        <p>Numéro: {{ patient?.dossier_number ?? $route.params.id }}</p>
      </div>

      <!-- Header Actions: View Mode -->
      <button v-if="!isEditing && patient" class="dash-btn-edit" @click="beginEdit">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
        Modifier
      </button>

      <!-- Header Actions: Edit Mode -->
      <div v-else class="dash-header-edit-actions">
        <button class="dash-btn-save" @click="saveContact">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
          Enregistrer
        </button>
        <button class="dash-btn-cancel-header" @click="cancelEdit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          Annuler
        </button>
      </div>
    </div>

    <p v-if="hospitalsLoadError" class="auth-error" style="margin: 0 1rem 1rem">{{ hospitalsLoadError }}</p>

    <!-- Patient Hero Card (Read-only for now) -->
    <div class="dash-patient-hero" :class="{ 'edit-mode': isEditing }">
      <div class="dash-patient-hero-avatar">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      </div>
      <div class="dash-patient-hero-info">
        <h2>{{ patient ? `${patient.first_name} ${patient.last_name}` : '…' }}</h2>
        <div class="dash-patient-hero-stats">
          <div class="dash-hero-stat">
            <span class="label">Âge</span>
            <span class="value">{{ patient?.age != null ? patient.age + ' ans' : '—' }}</span>
          </div>
          <div class="dash-hero-stat">
            <span class="label">Terme</span>
            <span class="value">{{ patient?.semaines_amenorrhee != null ? patient.semaines_amenorrhee + ' semaines' : '—' }}</span>
          </div>
          <div class="dash-hero-stat">
            <span class="label">Groupe sanguin</span>
            <span class="value">{{ patient?.blood_group || '—' }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Contact Info Card -->
    <div class="dash-section">
      <p v-if="contactSaveError" class="auth-error" style="margin-bottom: 0.75rem;">{{ contactSaveError }}</p>
      <div class="dash-card dash-card--contact" :class="{ active: isEditing }">
        <h3>Informations de contact</h3>
        
        <!-- View Mode: Contact Info -->
        <div v-if="!isEditing && patient" class="dash-contact-grid">
          <div class="dash-contact-item">
            <span class="label">Téléphone</span>
            <span class="value">{{ patient.phone || '—' }}</span>
          </div>
          <div class="dash-contact-item">
            <span class="label">Email</span>
            <span class="value">{{ patient.email || '—' }}</span>
          </div>
          <div class="dash-contact-item full">
            <span class="label">Adresse</span>
            <span class="value">{{ patient.address || '—' }}</span>
          </div>
          <div class="dash-contact-item full">
            <span class="label">Contact d'urgence</span>
            <span class="value">{{ patient.emergency_contact || '—' }}</span>
          </div>
          <div class="dash-contact-item">
            <span class="label">Hôpital</span>
            <span class="value">{{ patient.hospital?.name || '—' }}</span>
          </div>
          <div class="dash-contact-item">
            <span class="label">Service</span>
            <span class="value">{{ patient.service?.name || '—' }}</span>
          </div>
          <div class="dash-contact-item full">
            <span class="label">Allergies</span>
            <span class="value text-danger">{{ patient.allergies || 'Aucune' }}</span>
          </div>
        </div>

        <!-- Edit Mode: Contact Inputs -->
        <div v-else-if="patient" class="dash-contact-grid dash-contact-edit-grid">
          <div class="dash-field">
            <label>Téléphone</label>
            <input v-model="editForm.phone" type="tel" />
          </div>
          <div class="dash-field">
            <label>Email</label>
            <input v-model="editForm.email" type="email" />
          </div>
          <div class="dash-field full">
            <label>Adresse</label>
            <input v-model="editForm.address" type="text" />
          </div>
          <div class="dash-field full">
            <label>Contact d'urgence</label>
            <input v-model="editForm.emergency_contact" type="text" />
          </div>
          <div class="dash-field">
            <label>Hôpital</label>
            <div class="dash-select-wrapper">
              <select v-model="hospitalId">
                <option value="">Sélectionner</option>
                <option v-for="h in hospitals" :key="h.id" :value="String(h.id)">{{ h.name }}</option>
              </select>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </div>
          </div>
          <div class="dash-field">
            <label>Service</label>
            <div class="dash-select-wrapper">
              <select v-model="serviceId" :disabled="!hospitalId">
                <option value="">Sélectionner</option>
                <option v-for="s in servicesForHospital" :key="s.id" :value="String(s.id)">{{ s.name }}</option>
              </select>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </div>
          </div>
          <div class="dash-field full">
            <label>Allergies</label>
            <input v-model="editForm.allergies" type="text" />
          </div>
        </div>
      </div>
    </div>

    <!-- Antécédents (lecture + édition) -->
    <div class="dash-antecedents-summary">
      <p v-if="antSuccess" class="dash-antecedent-banner">{{ antSuccess }}</p>
      <div class="dash-card dash-card--summary pink">
        <div class="summary-header summary-header--with-action">
          <div class="summary-header-start">
            <div class="summary-icon icon-pink">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </div>
            <h4>Antécédents familiaux</h4>
          </div>
          <button
            v-if="editingAnt !== 'fam'"
            type="button"
            class="dash-antecedent-edit-btn dash-antecedent-edit-btn--compact"
            :disabled="savingAnt || (editingAnt != null && editingAnt !== 'fam')"
            @click="startAntEdit('fam')"
          >
            Modifier
          </button>
        </div>
        <div class="summary-content">
          <template v-if="editingAnt === 'fam'">
            <div class="dash-antecedent-edit">
              <p class="dash-antecedent-edit-hint">Une ligne par information (titre + détail).</p>
              <div v-for="(row, idx) in rowsAntDraft" :key="idx" class="dash-antecedent-edit-row">
                <input v-model="row.key" type="text" placeholder="Ex. Diabète" />
                <input v-model="row.value" type="text" placeholder="Ex. Oui" />
                <button type="button" class="dash-antecedent-edit-remove" :aria-label="'Supprimer la ligne ' + (idx + 1)" @click="removeAntRow(idx)">×</button>
              </div>
              <button type="button" class="dash-antecedent-edit-add" @click="rowsAntDraft.push({ key: '', value: '' })">+ Ajouter une ligne</button>
              <div class="dash-antecedent-edit-actions">
                <button type="button" class="dash-antecedent-btn-cancel" :disabled="savingAnt" @click="cancelAntEdit">Annuler</button>
                <button type="button" class="dash-antecedent-btn-save" :disabled="savingAnt" @click="saveAntSection('fam')">
                  {{ savingAnt ? '…' : 'Enregistrer' }}
                </button>
              </div>
              <p v-if="antError" class="dash-antecedent-msg dash-antecedent-msg--err">{{ antError }}</p>
            </div>
          </template>
          <template v-else>
            <template v-if="antecedentsFamiliaux.length">
              <div v-for="(item, i) in antecedentsFamiliaux" :key="i" class="content-item">
                <strong>{{ item.title || 'Item' }}</strong>
                <p>{{ item.detail || '' }}</p>
              </div>
            </template>
            <p v-else class="value">Aucun renseigné</p>
          </template>
        </div>
      </div>

      <div class="dash-card dash-card--summary blue">
        <div class="summary-header summary-header--with-action">
          <div class="summary-header-start">
            <div class="summary-icon icon-blue">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
            </div>
            <h4>Antécédents médicaux</h4>
          </div>
          <button
            v-if="editingAnt !== 'med'"
            type="button"
            class="dash-antecedent-edit-btn dash-antecedent-edit-btn--compact"
            :disabled="savingAnt || (editingAnt != null && editingAnt !== 'med')"
            @click="startAntEdit('med')"
          >
            Modifier
          </button>
        </div>
        <div class="summary-content">
          <template v-if="editingAnt === 'med'">
            <div class="dash-antecedent-edit">
              <p class="dash-antecedent-edit-hint">Chirurgies, maladies chroniques, traitements…</p>
              <div v-for="(row, idx) in rowsAntDraft" :key="idx" class="dash-antecedent-edit-row">
                <input v-model="row.key" type="text" placeholder="Ex. Chirurgies" />
                <input v-model="row.value" type="text" placeholder="Ex. Appendicectomie" />
                <button type="button" class="dash-antecedent-edit-remove" :aria-label="'Supprimer la ligne ' + (idx + 1)" @click="removeAntRow(idx)">×</button>
              </div>
              <button type="button" class="dash-antecedent-edit-add" @click="rowsAntDraft.push({ key: '', value: '' })">+ Ajouter une ligne</button>
              <div class="dash-antecedent-edit-actions">
                <button type="button" class="dash-antecedent-btn-cancel" :disabled="savingAnt" @click="cancelAntEdit">Annuler</button>
                <button type="button" class="dash-antecedent-btn-save" :disabled="savingAnt" @click="saveAntSection('med')">
                  {{ savingAnt ? '…' : 'Enregistrer' }}
                </button>
              </div>
              <p v-if="antError" class="dash-antecedent-msg dash-antecedent-msg--err">{{ antError }}</p>
            </div>
          </template>
          <template v-else>
            <template v-if="antecedentsMedicaux.length">
              <div v-for="(item, i) in antecedentsMedicaux" :key="i" class="content-item">
                <strong>{{ item.title || 'Item' }}</strong>
                <p>{{ item.detail || '' }}</p>
              </div>
            </template>
            <p v-else class="value">Aucun renseigné</p>
          </template>
        </div>
      </div>

      <div class="dash-card dash-card--summary violet">
        <div class="summary-header summary-header--with-action">
          <div class="summary-header-start">
            <div class="summary-icon icon-violet">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v10m0 0l-4-4m4 4l4-4M5 22h14"/></svg>
            </div>
            <h4>Antécédents gynéco-obstétriques</h4>
          </div>
          <button
            v-if="editingAnt !== 'gyneo'"
            type="button"
            class="dash-antecedent-edit-btn dash-antecedent-edit-btn--compact"
            :disabled="savingAnt || (editingAnt != null && editingAnt !== 'gyneo')"
            @click="startAntEdit('gyneo')"
          >
            Modifier
          </button>
        </div>
        <div class="summary-content">
          <template v-if="editingAnt === 'gyneo'">
            <div class="dash-antecedent-edit">
              <p class="dash-antecedent-edit-hint">Grossesses précédentes, cycles, contraception…</p>
              <div v-for="(row, idx) in rowsAntDraft" :key="idx" class="dash-antecedent-edit-row">
                <input v-model="row.key" type="text" placeholder="Ex. Grossesses" />
                <input v-model="row.value" type="text" placeholder="Ex. 2" />
                <button type="button" class="dash-antecedent-edit-remove" :aria-label="'Supprimer la ligne ' + (idx + 1)" @click="removeAntRow(idx)">×</button>
              </div>
              <button type="button" class="dash-antecedent-edit-add" @click="rowsAntDraft.push({ key: '', value: '' })">+ Ajouter une ligne</button>
              <div class="dash-antecedent-edit-actions">
                <button type="button" class="dash-antecedent-btn-cancel" :disabled="savingAnt" @click="cancelAntEdit">Annuler</button>
                <button type="button" class="dash-antecedent-btn-save" :disabled="savingAnt" @click="saveAntSection('gyneo')">
                  {{ savingAnt ? '…' : 'Enregistrer' }}
                </button>
              </div>
              <p v-if="antError" class="dash-antecedent-msg dash-antecedent-msg--err">{{ antError }}</p>
            </div>
          </template>
          <template v-else>
            <template v-if="antecedentsGyneo.length">
              <div v-for="(item, i) in antecedentsGyneo" :key="i" class="content-item">
                <strong>{{ item.title || 'Item' }}</strong>
                <p>{{ item.detail || '' }}</p>
              </div>
            </template>
            <p v-else class="value">Aucun renseigné</p>
          </template>
        </div>
      </div>
    </div>

    <!-- Upcoming Appointments (Read-only) -->
    <div class="dash-section">
      <div class="dash-card dash-card--rdv">
        <div class="card-header">
          <div class="header-main">
            <div class="icon-rdv">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            </div>
            <h3>Prochains rendez-vous</h3>
          </div>
          <button type="button" class="btn-add" :disabled="!patient || rdvSaving" @click="openRdvModal">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Ajouter
          </button>
        </div>
        <div class="rdv-list">
          <div v-for="rdv in (patient?.upcoming_appointments || [])" :key="rdv.id" class="rdv-item">
            <div class="rdv-date">
              <span class="day">{{ dayFromIso(rdv.scheduled_at) }}</span>
              <span class="month">{{ monthFromIso(rdv.scheduled_at) }}</span>
            </div>
            <div class="rdv-details">
              <strong>{{ rdv.type }}</strong>
              <span>{{ rdv.professional_name || '—' }}</span>
              <span class="time">{{ timeFromIso(rdv.scheduled_at) }}</span>
            </div>
          </div>
        </div>
        <p v-if="patient && (!patient.upcoming_appointments || !patient.upcoming_appointments.length)" class="dash-no-rdv">Aucun rendez-vous à venir.</p>
      </div>
    </div>

    <!-- Consultation History (Read-only) -->
    <div class="dash-section">
      <div class="dash-card dash-card--history">
        <div class="card-header">
          <div class="header-main">
            <div class="icon-history">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            </div>
            <h3>Historique des consultations</h3>
          </div>
        </div>
        <div class="history-list">
          <div v-for="c in (patient?.consultations || [])" :key="c.id" class="history-item">
            <div class="history-date">
              <span class="day">{{ dayFromDate(c.consultation_date) }}</span>
              <span class="month">{{ monthFromDate(c.consultation_date) }}</span>
            </div>
            <div class="history-main">
              <strong>{{ c.type || 'Consultation' }}</strong>
              <span>{{ c.result_status || '—' }}</span>
            </div>
            <div class="history-arrow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </div>
          </div>
        </div>
        <p v-if="patient && (!patient.consultations || !patient.consultations.length)" class="dash-no-rdv">Aucune consultation.</p>
      </div>
    </div>
    </div>

    <Teleport to="body">
      <div v-if="showRdvModal" class="dash-modal-backdrop" role="presentation" @click.self="closeRdvModal">
        <div class="dash-modal-card" role="dialog" aria-labelledby="rdv-modal-title" @click.stop>
          <h3 id="rdv-modal-title" class="dash-modal-title">Nouveau rendez-vous</h3>
          <p class="dash-modal-sub">Pour {{ patient ? `${patient.first_name} ${patient.last_name}` : '…' }}</p>

          <form class="dash-modal-form" @submit.prevent="submitRdv">
            <div class="dash-field">
              <label>Date <span>*</span></label>
              <input v-model="rdvForm.date" type="date" required />
            </div>
            <div class="dash-field">
              <label>Heure <span>*</span></label>
              <input v-model="rdvForm.time" type="time" required />
            </div>
            <div class="dash-field full-width">
              <label>Type de rendez-vous <span>*</span></label>
              <input v-model="rdvForm.type" type="text" required maxlength="100" list="rdv-type-suggestions" placeholder="Ex. Consultation de suivi" />
              <datalist id="rdv-type-suggestions">
                <option value="Consultation de suivi" />
                <option value="Échographie" />
                <option value="Préparation à l'accouchement" />
                <option value="Visite de contrôle" />
                <option value="Urgences gynéco-obstétriques" />
              </datalist>
            </div>
            <div class="dash-field full-width">
              <label>Professionnel (optionnel)</label>
              <input v-model="rdvForm.professional_name" type="text" maxlength="255" placeholder="Dr …" />
            </div>
            <div class="dash-field full-width">
              <label>Lieu (optionnel)</label>
              <input v-model="rdvForm.location" type="text" placeholder="Service, salle…" />
            </div>
            <div class="dash-field full-width">
              <label>Notes (optionnel)</label>
              <textarea v-model="rdvForm.notes" rows="2" placeholder="Consignes pour la patiente…" />
            </div>

            <p v-if="rdvError" class="auth-error">{{ rdvError }}</p>

            <div class="dash-modal-actions">
              <button type="button" class="dash-btn dash-btn--cancel" @click="closeRdvModal">Annuler</button>
              <button type="submit" class="dash-btn dash-btn--submit" :disabled="rdvSaving">
                {{ rdvSaving ? 'Enregistrement…' : 'Créer le rendez-vous' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const route = useRoute()
const api = useApi()
const { hospitals, hospitalsLoadError, fetchHospitals } = useHospitalOptions()
const hospitalId = ref('')
const serviceId = ref('')
const syncingFromPatient = ref(false)
const servicesForHospital = computed(() => {
  const h = hospitals.value.find((x) => String(x.id) === String(hospitalId.value))
  return h?.services ?? []
})
watch(hospitalId, () => {
  if (syncingFromPatient.value) return
  serviceId.value = ''
})

const patient = ref(null)
const isEditing = ref(false)
const editForm = ref({ phone: '', email: '', address: '', emergency_contact: '', allergies: '' })
const loading = ref(true)
const contactSaveError = ref('')

const showRdvModal = ref(false)
const rdvSaving = ref(false)
const rdvError = ref('')
const rdvForm = ref({
  date: '',
  time: '',
  type: '',
  professional_name: '',
  location: '',
  notes: '',
})

type AntSection = 'fam' | 'med' | 'gyneo'
type AntRow = { key: string; value: string }

const editingAnt = ref<AntSection | null>(null)
const rowsAntDraft = ref<AntRow[]>([{ key: '', value: '' }])
const savingAnt = ref(false)
const antError = ref('')
const antSuccess = ref('')

function apiAntField(s: AntSection): 'antecedents_familiaux' | 'antecedents_medicaux' | 'antecedents_gyneo' {
  if (s === 'fam') return 'antecedents_familiaux'
  if (s === 'med') return 'antecedents_medicaux'
  return 'antecedents_gyneo'
}

function rawAntecedents(pat: Record<string, unknown> | null, s: AntSection): unknown {
  if (!pat) return undefined
  return pat[apiAntField(s)]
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

function rowsToAntObject(rows: AntRow[]): Record<string, string> {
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

function startAntEdit(section: AntSection) {
  antSuccess.value = ''
  antError.value = ''
  editingAnt.value = section
  rowsAntDraft.value = antecedentsToRows(rawAntecedents(patient.value as Record<string, unknown> | null, section))
}

function cancelAntEdit() {
  editingAnt.value = null
  antError.value = ''
  rowsAntDraft.value = [{ key: '', value: '' }]
}

function removeAntRow(idx: number) {
  if (rowsAntDraft.value.length <= 1) {
    rowsAntDraft.value = [{ key: '', value: '' }]
    return
  }
  rowsAntDraft.value.splice(idx, 1)
}

async function saveAntSection(section: AntSection) {
  if (!patient.value) return
  antError.value = ''
  antSuccess.value = ''
  savingAnt.value = true
  try {
    const field = apiAntField(section)
    const payload = { [field]: rowsToAntObject(rowsAntDraft.value) }
    const data = await api.put<{ patient: Record<string, unknown> }>(`pro/patients/${patient.value.id}`, payload)
    patient.value = data.patient
    editingAnt.value = null
    rowsAntDraft.value = [{ key: '', value: '' }]
    antSuccess.value = 'Antécédents enregistrés.'
    window.setTimeout(() => {
      antSuccess.value = ''
    }, 4000)
  } catch (e: unknown) {
    const err = e as { data?: { message?: string; errors?: Record<string, string[]> } }
    if (err?.data?.errors) {
      antError.value = Object.values(err.data.errors).flat()[0] || 'Erreur de validation.'
    } else {
      antError.value = err?.data?.message || 'Enregistrement impossible.'
    }
  } finally {
    savingAnt.value = false
  }
}

const months = ['JAN', 'FÉV', 'MAR', 'AVR', 'MAI', 'JUIN', 'JUIL', 'AOÛT', 'SEPT', 'OCT', 'NOV', 'DÉC']

function dayFromDate(d) {
  if (!d) return '–'
  const s = String(d)
  const parts = s.includes('-') ? s.split('-') : s.split('/')
  return parts[2] || parts[0] || '–'
}

function monthFromDate(d) {
  if (!d) return ''
  const s = String(d)
  const parts = s.includes('-') ? s.split('-') : s.split('/')
  const n = parseInt(parts[1] || parts[0], 10)
  return months[n - 1] || ''
}

function dayFromIso(iso) {
  if (!iso) return '–'
  const d = new Date(iso)
  return d.getDate()
}

function monthFromIso(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  return months[d.getMonth()] || ''
}

function timeFromIso(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  return 'À ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
}

function syncHospitalFromPatient() {
  if (!patient.value) return
  syncingFromPatient.value = true
  hospitalId.value =
    patient.value.hospital_id != null && patient.value.hospital_id !== ''
      ? String(patient.value.hospital_id)
      : ''
  serviceId.value =
    patient.value.service_id != null && patient.value.service_id !== ''
      ? String(patient.value.service_id)
      : ''
  syncingFromPatient.value = false
}

function beginEdit() {
  syncHospitalFromPatient()
  isEditing.value = true
}

function cancelEdit() {
  isEditing.value = false
  if (patient.value) {
    editForm.value = {
      phone: patient.value.phone || '',
      email: patient.value.email || '',
      address: patient.value.address || '',
      emergency_contact: patient.value.emergency_contact || '',
      allergies: patient.value.allergies || '',
    }
    syncHospitalFromPatient()
  }
}

function defaultRdvDateTime() {
  const d = new Date()
  d.setMinutes(0, 0, 0)
  d.setHours(d.getHours() + 1)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const h = String(d.getHours()).padStart(2, '0')
  const min = String(d.getMinutes()).padStart(2, '0')
  return { date: `${y}-${m}-${day}`, time: `${h}:${min}` }
}

function openRdvModal() {
  rdvError.value = ''
  const { date, time } = defaultRdvDateTime()
  rdvForm.value = {
    date,
    time,
    type: '',
    professional_name: '',
    location: '',
    notes: '',
  }
  showRdvModal.value = true
}

function closeRdvModal() {
  if (rdvSaving.value) return
  showRdvModal.value = false
  rdvError.value = ''
}

async function submitRdv() {
  if (!patient.value) return
  rdvError.value = ''
  const { date, time, type, professional_name, location, notes } = rdvForm.value
  if (!date || !time || !type?.trim()) {
    rdvError.value = 'Indiquez la date, l’heure et le type de rendez-vous.'
    return
  }
  const scheduledAt = `${date}T${time.length === 5 ? `${time}:00` : time}`
  rdvSaving.value = true
  try {
    await api.post<{ appointment: Record<string, unknown> }>(`pro/patients/${patient.value.id}/appointments`, {
      scheduled_at: scheduledAt,
      type: type.trim(),
      professional_name: professional_name?.trim() || undefined,
      location: location?.trim() || undefined,
      notes: notes?.trim() || undefined,
    })
    showRdvModal.value = false
    await reloadPatient()
  } catch (e: unknown) {
    const err = e as { data?: { message?: string; errors?: Record<string, string[]> } }
    if (err?.data?.errors) {
      rdvError.value = Object.values(err.data.errors).flat()[0] || 'Impossible de créer le rendez-vous.'
    } else {
      rdvError.value = err?.data?.message || 'Impossible de créer le rendez-vous.'
    }
  } finally {
    rdvSaving.value = false
  }
}

async function reloadPatient() {
  const id = route.params.id
  if (!id) return
  const data = await api.get<{ patient: Record<string, unknown> }>(`pro/patients/${id}`)
  patient.value = data.patient
  if (patient.value) {
    editForm.value = {
      phone: patient.value.phone || '',
      email: patient.value.email || '',
      address: patient.value.address || '',
      emergency_contact: patient.value.emergency_contact || '',
      allergies: patient.value.allergies || '',
    }
    syncHospitalFromPatient()
  }
}

async function saveContact() {
  contactSaveError.value = ''
  if (!patient.value) return
  if (!hospitalId.value || !serviceId.value) {
    contactSaveError.value = 'Choisissez un hôpital et un service.'
    return
  }
  try {
    const payload = {
      ...editForm.value,
      hospital_id: hospitalId.value,
      service_id: serviceId.value,
    }
    const data = await api.put<{ patient: Record<string, unknown> }>(`pro/patients/${patient.value.id}`, payload)
    patient.value = data.patient
    isEditing.value = false
  } catch {
    // keep edit mode
  }
}

onMounted(async () => {
  if (!api.getToken()) {
    await navigateTo('/pro/signin')
    return
  }
  const id = route.params.id
  if (!id) return
  try {
    await fetchHospitals()
    await reloadPatient()
  } catch {
    patient.value = null
  } finally {
    loading.value = false
  }
})
</script>
