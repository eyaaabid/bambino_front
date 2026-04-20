<template>
  <NuxtLayout name="dashboard">
    <div class="fm-page">
      <div class="fm-hero fm-hero--purple">
        <div>
          <h1>Espace Accouchement</h1>
          <p>Informations sur votre accouchement et votre nouveau-né</p>
        </div>
        <div class="fm-hero-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/></svg>
        </div>
      </div>

      <div class="fm-panel fm-panel--purple-border">
        <div class="fm-section-head">
          <div class="fm-section-head-icon fm-section-head-icon--heart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </div>
          <h2>Accouchement</h2>
        </div>

        <div class="fm-stack-y">
          <div class="fm-grid cols-2">
            <div class="fm-tile-pink">
              <p class="fm-label">Effectué par (nom et qualité)</p>
              <p class="fm-value">{{ deliveryInfo.performedBy }}</p>
            </div>
            <div class="fm-tile-pink">
              <p class="fm-label">Date</p>
              <p class="fm-value">{{ deliveryInfo.date || 'À venir' }}</p>
            </div>
          </div>

          <div class="fm-grid cols-3">
            <div class="fm-tile-white">
              <p class="fm-label">À terme</p>
              <span class="fm-tag" :class="deliveryInfo.atTerm ? 'fm-tag--green' : 'fm-tag--amber'">{{ deliveryInfo.atTerm ? 'Oui' : 'Non' }}</span>
            </div>
            <div class="fm-tile-white">
              <p class="fm-label">Présentation</p>
              <p class="fm-value">{{ deliveryInfo.presentation }}</p>
            </div>
            <div class="fm-tile-white">
              <p class="fm-label">Manœuvre</p>
              <p class="fm-value">{{ deliveryInfo.maneuver }}</p>
            </div>
          </div>

          <div class="fm-grid cols-2">
            <div class="fm-tile-white">
              <p class="fm-label">Médicament au cours de travail</p>
              <p class="fm-value">{{ deliveryInfo.laborMedication }}</p>
            </div>
            <div class="fm-tile-white">
              <p class="fm-label">Rupture des membranes</p>
              <span class="fm-tag" :class="deliveryInfo.membraneRupture === '< 12h' ? 'fm-tag--green' : 'fm-tag--amber'">{{ deliveryInfo.membraneRupture }}</span>
            </div>
          </div>

          <div class="fm-grid cols-2">
            <div class="fm-tile-white">
              <p class="fm-label">Couleur du LA</p>
              <p class="fm-value">{{ deliveryInfo.laColor }}</p>
            </div>
            <div class="fm-tile-white">
              <p class="fm-label">Délivrance</p>
              <p class="fm-value">{{ deliveryInfo.delivery }}</p>
            </div>
          </div>

          <div class="fm-tile-white">
            <p class="fm-label">Complication du post partum</p>
            <div style="display: flex; align-items: center; gap: 16px; flex-wrap: wrap;">
              <span class="fm-tag" :class="deliveryInfo.postPartumComplications ? 'fm-tag--red' : 'fm-tag--green'">{{ deliveryInfo.postPartumComplications ? 'Oui' : 'Non' }}</span>
              <p v-if="deliveryInfo.postPartumComplications" class="fm-value" style="font-weight: 500;">{{ deliveryInfo.complicationsDetails }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="fm-panel">
        <div class="fm-section-head">
          <div class="fm-section-head-icon fm-section-head-icon--baby">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/></svg>
          </div>
          <h2>État du nouveau-né à la naissance</h2>
        </div>

        <div class="fm-stack-y">
          <div class="fm-grid cols-2">
            <div class="fm-tile-blue">
              <p class="fm-label">Apgar à 1 minute</p>
              <p class="fm-apgar">{{ newbornInfo.apgar1min }}</p>
            </div>
            <div class="fm-tile-blue">
              <p class="fm-label">Apgar à 5 minutes</p>
              <p class="fm-apgar">{{ newbornInfo.apgar5min }}</p>
            </div>
          </div>

          <div class="fm-grid cols-2">
            <div class="fm-tile-white">
              <p class="fm-label">Cri immédiat</p>
              <span class="fm-tag" :class="newbornInfo.immediateCry ? 'fm-tag--green' : 'fm-tag--red'">{{ newbornInfo.immediateCry ? 'Oui' : 'Non' }}</span>
            </div>
            <div class="fm-tile-white">
              <p class="fm-label">Cyanose</p>
              <span class="fm-tag" :class="newbornInfo.cyanosis ? 'fm-tag--red' : 'fm-tag--green'">{{ newbornInfo.cyanosis ? 'Oui' : 'Non' }}</span>
            </div>
          </div>

          <div class="fm-tile-purple">
            <p class="fm-label">Examen à la naissance</p>
            <p class="fm-value">{{ newbornInfo.birthExamination }}</p>
          </div>

          <div class="fm-tile-white">
            <p class="fm-label">Fait par (fonction)</p>
            <p class="fm-value">{{ newbornInfo.performedByDoctor }}</p>
          </div>

          <div class="fm-grid cols-3">
            <div class="fm-tile-green">
              <p class="fm-label">Poids</p>
              <p class="fm-apgar" style="color: #15803d;">{{ newbornInfo.weight }}</p>
            </div>
            <div class="fm-tile-green">
              <p class="fm-label">Taille</p>
              <p class="fm-apgar" style="color: #15803d;">{{ newbornInfo.height }}</p>
            </div>
            <div class="fm-tile-green">
              <p class="fm-label">Périmètre crânien (P.C)</p>
              <p class="fm-apgar" style="color: #15803d;">{{ newbornInfo.headCircumference }}</p>
            </div>
          </div>

          <div class="fm-grid cols-2">
            <div class="fm-tile-white">
              <p class="fm-label">Vitamine K</p>
              <span class="fm-tag" :class="newbornInfo.vitaminK ? 'fm-tag--green' : 'fm-tag--amber'">{{ newbornInfo.vitaminK ? 'Oui' : 'Non' }}</span>
            </div>
            <div class="fm-tile-white">
              <p class="fm-label">Groupe sanguin du bébé</p>
              <p class="fm-value">{{ newbornInfo.bloodGroup }}</p>
            </div>
          </div>

          <div class="fm-tile-white">
            <p class="fm-label">Malformations</p>
            <p class="fm-value">{{ newbornInfo.malformations }}</p>
          </div>

          <div class="fm-tile-amber">
            <p class="fm-label">Autres observations</p>
            <p class="fm-value">{{ newbornInfo.otherObservations }}</p>
          </div>
        </div>
      </div>

      <div class="fm-notice">
        <div class="fm-notice-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        </div>
        <div>
          <h3>Informations importantes</h3>
          <p>
            Ces informations sont remplies par votre équipe médicale lors de votre accouchement.
            Elles constituent un document important pour le suivi de santé de votre nouveau-né.
          </p>
        </div>
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const deliveryInfo = ref({
  performedBy: '',
  date: '',
  atTerm: true,
  presentation: '',
  maneuver: '',
  laborMedication: '',
  membraneRupture: '',
  laColor: '',
  delivery: '',
  postPartumComplications: false,
  complicationsDetails: '',
})

const newbornInfo = ref({
  apgar1min: '',
  apgar5min: '',
  immediateCry: true,
  cyanosis: false,
  birthExamination: '',
  performedByDoctor: '',
  weight: '',
  height: '',
  headCircumference: '',
  vitaminK: false,
  bloodGroup: '',
  malformations: '',
  otherObservations: '',
})

const api = useApi()

onMounted(async () => {
  if (!api.getToken()) {
    await navigateTo('/maman/signin')
    return
  }
  try {
    const data = await api.get<{ deliveryInfo: Record<string, unknown>; newbornInfo: Record<string, unknown> }>('maman/accouchement')
    if (data.deliveryInfo) {
      deliveryInfo.value = { ...deliveryInfo.value, ...data.deliveryInfo } as typeof deliveryInfo.value
    }
    if (data.newbornInfo) {
      newbornInfo.value = { ...newbornInfo.value, ...data.newbornInfo } as typeof newbornInfo.value
    }
  } catch {
    /* valeurs vides tant que le personnel n’a pas saisi les données */
  }
})
</script>
