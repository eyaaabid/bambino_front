<template>
  <NuxtLayout name="pro-dashboard">
    <!-- Page Header with Back Button -->
    <div class="dash-page-header">
      <NuxtLink to="/pro" class="dash-back-btn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
      </NuxtLink>
      <div class="dash-page-title-box">
        <h1>Nouveau Dossier Médical</h1>
        <p>Créez un dossier pour une nouvelle patiente</p>
      </div>
    </div>

    <!-- Form Container -->
    <div class="dash-form-container">
      <p v-if="hospitalsLoadError" class="auth-error" style="margin-bottom: 1rem;">{{ hospitalsLoadError }}</p>
      <p v-if="error" class="auth-error" style="margin-bottom: 1rem;">{{ error }}</p>
      <!-- Section 1: Informations personnelles -->
      <div class="dash-form-section">
        <div class="dash-section-header">
          <div class="dash-section-icon dash-section-icon--person">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </div>
          <h3>Informations personnelles</h3>
        </div>
        
        <div class="dash-form-grid">
          <div class="dash-field">
            <label>Prénom <span>*</span></label>
            <input v-model="form.first_name" type="text" placeholder="Prénom" />
          </div>
          <div class="dash-field">
            <label>Nom <span>*</span></label>
            <input v-model="form.last_name" type="text" placeholder="Nom" />
          </div>
          <div class="dash-field">
            <label>Date de naissance</label>
            <input v-model="form.date_of_birth" type="date" placeholder="jj.mm.aaaa" />
          </div>
          <div class="dash-field">
            <label>Groupe sanguin</label>
            <div class="dash-select-wrapper">
              <select v-model="form.blood_group">
                <option value="">Sélectionner</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </div>
          </div>
          <div class="dash-field full-width">
            <label>Allergies connues</label>
            <input v-model="form.allergies" type="text" placeholder="Ex: Pénicilline, Latex..." />
          </div>
          <div class="dash-field">
            <label>Téléphone</label>
            <input v-model="form.phone" type="tel" placeholder="+33 6 12 34 56 78" />
          </div>
          <div class="dash-field">
            <label>Email</label>
            <input v-model="form.email" type="email" placeholder="email@exemple.com" />
            <p class="dash-field-hint">
              Pour que la patiente retrouve ce dossier dans l’app après inscription, indiquez la <strong>même adresse email</strong> qu’elle utilisera (et le même hôpital / service que sur son compte).
            </p>
          </div>
          <div class="dash-field full-width">
            <label>Adresse</label>
            <input v-model="form.address" type="text" placeholder="Adresse complète" />
          </div>
          <div class="dash-field full-width">
            <label>Contact d'urgence</label>
            <input v-model="form.emergency_contact" type="text" placeholder="Nom et téléphone" />
          </div>
          <div class="dash-field">
            <label>Hôpital de référence <span>*</span></label>
            <div class="dash-select-wrapper">
              <select v-model="hospitalId">
                <option value="">Sélectionner</option>
                <option v-for="h in hospitals" :key="h.id" :value="String(h.id)">{{ h.name }}</option>
              </select>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </div>
          </div>
          <div class="dash-field">
            <label>Service <span>*</span></label>
            <div class="dash-select-wrapper">
              <select v-model="serviceId" :disabled="!hospitalId">
                <option value="">Sélectionner</option>
                <option v-for="s in servicesForHospital" :key="s.id" :value="String(s.id)">{{ s.name }}</option>
              </select>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Section 2: Informations sur la grossesse -->
      <div class="dash-form-section">
        <div class="dash-section-header">
          <div class="dash-section-icon dash-section-icon--pregnancy">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          </div>
          <h3>Informations sur la grossesse</h3>
        </div>
        
        <div class="dash-form-grid">
          <div class="dash-field">
            <label>Date des dernières règles (DDR)</label>
            <input v-model="form.ddr" type="date" placeholder="jj.mm.aaaa" />
          </div>
          <div class="dash-field">
            <label>Date prévue d'accouchement (DPA)</label>
            <input v-model="form.dpa" type="date" placeholder="jj.mm.aaaa" />
          </div>
          <div class="dash-field">
            <label>Gravida (nombre de grossesses)</label>
            <input v-model.number="form.gravida" type="number" placeholder="1" min="0" />
          </div>
          <div class="dash-field">
            <label>Para (nombre d'accouchements)</label>
            <input v-model.number="form.para" type="number" placeholder="0" min="0" />
          </div>
        </div>
      </div>

      <!-- Section 3: Antécédents familiaux -->
      <div class="dash-form-section">
        <div class="dash-section-header">
          <div class="dash-section-icon dash-section-icon--family">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </div>
          <h3>Antécédents familiaux</h3>
        </div>
        
        <div class="dash-checkbox-group">
          <label class="dash-checkbox">
            <input v-model="form.diabete_familial" type="checkbox" />
            <span class="checkmark"></span>
            Diabète familial
          </label>
          <label class="dash-checkbox">
            <input v-model="form.hypertension_familiale" type="checkbox" />
            <span class="checkmark"></span>
            Hypertension familiale
          </label>
        </div>
        <div class="dash-field full-width">
          <label>Autres antécédents familiaux</label>
          <textarea v-model="form.antecedents_familiaux_autres" placeholder="Maladies génétiques, cancers, etc."></textarea>
        </div>
      </div>

      <!-- Section 4: Antécédents médicaux -->
      <div class="dash-form-section">
        <div class="dash-section-header">
          <div class="dash-section-icon dash-section-icon--medical">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
          </div>
          <h3>Antécédents médicaux</h3>
        </div>
        
        <div class="dash-field full-width">
          <label>Chirurgies antérieures</label>
          <textarea v-model="form.chirurgies" placeholder="Ex: Appendicectomie (2018)"></textarea>
        </div>
        <div class="dash-field full-width">
          <label>Maladies chroniques</label>
          <textarea v-model="form.maladies_chroniques" placeholder="Ex: Asthme, diabète, hypertension..."></textarea>
        </div>
      </div>

      <!-- Section 5: Antécédents gynéco-obstétriques -->
      <div class="dash-form-section">
        <div class="dash-section-header">
          <div class="dash-section-icon dash-section-icon--gyn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v10m0 0l-4-4m4 4l4-4M5 22h14"/></svg>
          </div>
          <h3>Antécédents gynéco-obstétriques</h3>
        </div>
        
        <div class="dash-field full-width">
          <label>Grossesses précédentes</label>
          <textarea v-model="form.grossesses_prev" placeholder="Détails sur les grossesses précédentes, issues..."></textarea>
        </div>
        <div class="dash-field full-width">
          <label>Cycles menstruels</label>
          <input v-model="form.cycles" type="text" placeholder="Ex: Cycles réguliers de 28 jours" />
        </div>
        <div class="dash-field full-width">
          <label>Contraception utilisée</label>
          <input v-model="form.contraception" type="text" placeholder="Ex: Pilule contraceptive" />
        </div>
      </div>

      <!-- Form Footer -->
      <div class="dash-form-footer">
        <button class="dash-btn dash-btn--cancel" type="button" @click="navigateTo('/pro/dossiers')">Annuler</button>
        <button class="dash-btn dash-btn--submit" type="button" :disabled="saving" @click="submit">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
          {{ saving ? 'Création...' : 'Créer le dossier' }}
        </button>
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const api = useApi()
const { hospitals, hospitalsLoadError, fetchHospitals } = useHospitalOptions()
const hospitalId = ref('')
const serviceId = ref('')
const servicesForHospital = computed(() => {
  const h = hospitals.value.find((x) => String(x.id) === String(hospitalId.value))
  return h?.services ?? []
})
watch(hospitalId, () => {
  serviceId.value = ''
})

const saving = ref(false)
const error = ref('')

const form = ref({
  first_name: '',
  last_name: '',
  date_of_birth: '',
  blood_group: '',
  allergies: '',
  phone: '',
  email: '',
  address: '',
  emergency_contact: '',
  ddr: '',
  dpa: '',
  gravida: 1,
  para: 0,
  diabete_familial: false,
  hypertension_familiale: false,
  antecedents_familiaux_autres: '',
  chirurgies: '',
  maladies_chroniques: '',
  grossesses_prev: '',
  cycles: '',
  contraception: '',
})

function buildPayload() {
  const f = form.value
  const antecedents_familiaux = {}
  if (f.diabete_familial) antecedents_familiaux.diabete = 'Oui'
  if (f.hypertension_familiale) antecedents_familiaux.hypertension = 'Oui'
  if (f.antecedents_familiaux_autres) antecedents_familiaux.autres = f.antecedents_familiaux_autres

  const antecedents_medicaux = {}
  if (f.chirurgies) antecedents_medicaux.chirurgies = f.chirurgies
  if (f.maladies_chroniques) antecedents_medicaux.maladies_chroniques = f.maladies_chroniques

  const antecedents_gyneo = {}
  if (f.grossesses_prev) antecedents_gyneo.grossesses_precedentes = f.grossesses_prev
  if (f.cycles) antecedents_gyneo.cycles = f.cycles
  if (f.contraception) antecedents_gyneo.contraception = f.contraception

  return {
    first_name: f.first_name,
    last_name: f.last_name,
    date_of_birth: f.date_of_birth || null,
    blood_group: f.blood_group || null,
    allergies: f.allergies || null,
    phone: f.phone || null,
    email: f.email || null,
    address: f.address || null,
    emergency_contact: f.emergency_contact || null,
    ddr: f.ddr || null,
    dpa: f.dpa || null,
    gravida: f.gravida,
    para: f.para,
    antecedents_familiaux: Object.keys(antecedents_familiaux).length ? antecedents_familiaux : null,
    antecedents_medicaux: Object.keys(antecedents_medicaux).length ? antecedents_medicaux : null,
    antecedents_gyneo: Object.keys(antecedents_gyneo).length ? antecedents_gyneo : null,
    hospital_id: hospitalId.value,
    service_id: serviceId.value,
  }
}

async function submit() {
  if (!form.value.first_name?.trim() || !form.value.last_name?.trim()) {
    error.value = 'Prénom et nom sont obligatoires.'
    return
  }
  if (!hospitalId.value || !serviceId.value) {
    error.value = 'Veuillez sélectionner un hôpital et un service.'
    return
  }
  error.value = ''
  saving.value = true
  try {
    const res = await api.post<{ patient: { id: number } }>('pro/patients', buildPayload())
    await navigateTo(`/pro/dossier/${res.patient.id}`)
  } catch (e: unknown) {
    const err = e as { data?: { message?: string; errors?: Record<string, string[]> } }
    if (err?.data?.errors) {
      const first = Object.values(err.data.errors).flat()[0]
      error.value = first || err.data.message || 'Erreur lors de la création du dossier.'
    } else {
      error.value = err?.data?.message || 'Erreur lors de la création du dossier.'
    }
  } finally {
    saving.value = false
  }
}

onMounted(async () => {
  if (!api.getToken()) {
    await navigateTo('/pro/signin')
    return
  }
  try {
    await fetchHospitals()
  } catch {
    error.value = 'Impossible de charger la liste des hôpitaux.'
  }
})
</script>
