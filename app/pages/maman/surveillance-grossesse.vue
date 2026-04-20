<template>
  <NuxtLayout name="dashboard">
    <div class="fm-page">
      <div class="fm-hero fm-hero--pink">
        <div>
          <h1>Surveillance de la Grossesse</h1>
          <p>Suivi de vos consultations prénatales</p>
        </div>
        <div class="fm-hero-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
        </div>
      </div>

      <div class="fm-panel">
        <h2>Informations générales</h2>
        <div class="fm-grid cols-4" style="margin-bottom: 20px;">
          <div class="fm-tile-pink">
            <p class="fm-label">Gestité</p>
            <p class="fm-value">{{ generalInfo.gravida }}</p>
          </div>
          <div class="fm-tile-pink">
            <p class="fm-label">Parité</p>
            <p class="fm-value">{{ generalInfo.parity }}</p>
          </div>
          <div class="fm-tile-purple">
            <p class="fm-label">DDR</p>
            <p class="fm-value">{{ generalInfo.ddr }}</p>
          </div>
          <div class="fm-tile-purple">
            <p class="fm-label">DPA</p>
            <p class="fm-value">{{ generalInfo.dpa }}</p>
          </div>
        </div>
        <div class="fm-grid cols-3">
          <div class="fm-tile-white">
            <p class="fm-label">Taille</p>
            <p class="fm-value">{{ generalInfo.height }}</p>
          </div>
          <div class="fm-tile-white">
            <p class="fm-label">Antécédents d'allaitement maternel</p>
            <p class="fm-value">{{ generalInfo.previousBreastfeeding }}</p>
          </div>
          <div class="fm-tile-white">
            <p class="fm-label">Pronostic de l'accouchement</p>
            <span
              class="fm-tag"
              :class="generalInfo.deliveryPrognosis === 'Normal' ? 'fm-tag--green' : 'fm-tag--amber'"
            >
              {{ generalInfo.deliveryPrognosis }}
            </span>
          </div>
        </div>
      </div>

      <div class="fm-panel">
        <div class="fm-panel-head">
          <h2>Tableau de surveillance</h2>
          <button type="button" class="fm-icon-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Ajouter une visite
          </button>
        </div>
        <div class="fm-scroll">
          <table class="fm-table">
            <thead>
              <tr>
                <th>Date de Visite</th>
                <th>Âge en SA</th>
                <th>Métrorragies</th>
                <th>Leucorrhées</th>
                <th>M.A</th>
                <th>H.U</th>
                <th>B.D.C</th>
                <th>Présentation</th>
                <th>T.A</th>
                <th>Œdèmes</th>
                <th>Albuminurie</th>
                <th>Glycosurie</th>
                <th>Hb</th>
                <th>Médicament</th>
                <th>Hospitalisation</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="visit in visits" :key="visit.id">
                <td>{{ visit.visitDate }}</td>
                <td><span class="fm-tag fm-tag--indigo">{{ visit.weeksGA }}</span></td>
                <td><span class="fm-tag" :class="visit.metrorragia ? 'fm-tag--red' : 'fm-tag--green'">{{ visit.metrorragia ? 'Oui' : 'Non' }}</span></td>
                <td><span class="fm-tag" :class="visit.leucorrhea ? 'fm-tag--amber' : 'fm-tag--green'">{{ visit.leucorrhea ? 'Oui' : 'Non' }}</span></td>
                <td>{{ visit.ma }}</td>
                <td>{{ visit.hu }}</td>
                <td>{{ visit.bdc }}</td>
                <td>{{ visit.presentation }}</td>
                <td>{{ visit.ta }}</td>
                <td><span class="fm-tag" :class="visit.edema ? 'fm-tag--amber' : 'fm-tag--green'">{{ visit.edema ? 'Oui' : 'Non' }}</span></td>
                <td>{{ visit.albuminuria }}</td>
                <td>{{ visit.glycosuria }}</td>
                <td>{{ visit.hb }}</td>
                <td>{{ visit.medication }}</td>
                <td>{{ visit.hospitalization }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="fm-notice">
        <div class="fm-notice-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
        </div>
        <div>
          <h3>À propos de la surveillance</h3>
          <p>
            Le tableau de surveillance permet un suivi régulier de l'évolution de votre grossesse.
            Chaque consultation est enregistrée avec tous les paramètres importants pour assurer
            un suivi optimal de votre santé et celle de votre bébé.
          </p>
        </div>
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

type MonitoringVisit = {
  id: number
  visitDate: string
  weeksGA: string
  metrorragia: boolean
  leucorrhea: boolean
  ma: string
  hu: string
  bdc: string
  presentation: string
  ta: string
  edema: boolean
  albuminuria: string
  glycosuria: string
  hb: string
  medication: string
  hospitalization: string
}

const visits = ref<MonitoringVisit[]>([])

const generalInfo = ref({
  gravida: '—',
  parity: '—',
  ddr: '—',
  dpa: '—',
  height: '—',
  previousBreastfeeding: '—',
  deliveryPrognosis: '—',
})

const api = useApi()

onMounted(async () => {
  if (!api.getToken()) {
    await navigateTo('/maman/signin')
    return
  }
  try {
    const data = await api.get<{ general: typeof generalInfo.value; visits: MonitoringVisit[] }>('maman/surveillance-grossesse')
    if (data.general) {
      generalInfo.value = { ...generalInfo.value, ...data.general }
    }
    if (Array.isArray(data.visits)) {
      visits.value = data.visits
    }
  } catch {
    /* affichage local minimal si l’API échoue */
  }
})
</script>
