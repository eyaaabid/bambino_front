<template>
  <NuxtLayout name="dashboard">
    <div class="fm-page">
      <div class="fm-hero fm-hero--indigo">
        <div>
          <h1>Vaccination</h1>
          <p>Suivi des vaccinations pour vous et votre bébé</p>
        </div>
        <div class="fm-hero-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 2 4 4"/><path d="m17 7 3-3"/><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"/><path d="m9 11 4 4"/><path d="m5 16-4 4"/><path d="m14 4 6 6"/></svg>
        </div>
      </div>

      <div class="fm-panel">
        <div class="fm-head-inline" style="margin-bottom: 20px;">
          <div class="fm-head-row">
            <div class="fm-section-head-icon fm-section-head-icon--heart">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </div>
            <div>
              <h2 style="margin: 0;">Vaccinations pour la femme enceinte</h2>
              <p class="fm-panel-sub">{{ motherDone }} sur {{ motherVaccinations.length }} effectuées</p>
            </div>
          </div>
          <div class="fm-ring" aria-hidden="true">{{ motherPct }}%</div>
        </div>

        <div class="fm-scroll">
          <table class="fm-table">
            <thead>
              <tr>
                <th>Période</th>
                <th>Vaccin</th>
                <th style="text-align: center;">Fait</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="v in motherVaccinations" :key="v.id">
                <td><span class="fm-value" style="font-size: 0.875rem;">{{ v.timing }}</span></td>
                <td>{{ v.vaccine }}</td>
                <td>
                  <div class="fm-switch-wrap">
                    <label class="fm-switch">
                      <input v-model="v.done" type="checkbox" />
                      <span class="fm-switch-slider"></span>
                    </label>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="fm-panel fm-panel--indigo-border">
        <div class="fm-head-inline" style="margin-bottom: 20px;">
          <div class="fm-head-row">
            <div class="fm-section-head-icon fm-section-head-icon--baby">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/></svg>
            </div>
            <div>
              <h2 style="margin: 0;">Vaccinations du bébé</h2>
              <p class="fm-panel-sub">{{ babyDone }} sur {{ babyVaccinations.length }} effectuées</p>
            </div>
          </div>
          <div class="fm-ring fm-ring--indigo" aria-hidden="true">{{ babyPct }}%</div>
        </div>

        <div class="fm-scroll">
          <table class="fm-table fm-table--indigo">
            <thead>
              <tr>
                <th>Âge</th>
                <th>Vaccins</th>
                <th style="text-align: center;">Fait</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="v in babyVaccinations" :key="v.id">
                <td><span class="fm-value" style="font-size: 0.875rem;">{{ v.age }}</span></td>
                <td>
                  <span v-for="(name, idx) in v.vaccines" :key="idx" class="fm-vac-badge">{{ name }}</span>
                </td>
                <td>
                  <div class="fm-switch-wrap">
                    <label class="fm-switch fm-switch--indigo">
                      <input v-model="v.done" type="checkbox" />
                      <span class="fm-switch-slider"></span>
                    </label>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="fm-notice">
        <div class="fm-notice-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 2 4 4"/><path d="m17 7 3-3"/><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"/><path d="m9 11 4 4"/><path d="m5 16-4 4"/><path d="m14 4 6 6"/></svg>
        </div>
        <div>
          <h3>Importance de la vaccination</h3>
          <p>
            La vaccination est essentielle pour protéger votre santé et celle de votre bébé.
            Suivez le calendrier vaccinal recommandé et consultez votre médecin pour toute question.
          </p>
          <ul>
            <li>Les vaccinations pendant la grossesse protègent la mère et le bébé</li>
            <li>Le calendrier vaccinal du bébé doit être respecté pour une protection optimale</li>
            <li>N'hésitez pas à discuter avec votre médecin de toute préoccupation</li>
          </ul>
        </div>
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
import { watch } from 'vue'

definePageMeta({ layout: false })

type MotherVaccination = { id: number; timing: string; vaccine: string; done: boolean }
type BabyVaccination = { id: number; age: string; vaccines: string[]; done: boolean }

const motherVaccinations = ref<MotherVaccination[]>([])

const babyVaccinations = ref<BabyVaccination[]>([])

const motherDone = computed(() => motherVaccinations.value.filter(v => v.done).length)
const babyDone = computed(() => babyVaccinations.value.filter(v => v.done).length)

const motherPct = computed(() => {
  const n = motherVaccinations.value.length
  if (!n) return 0
  return Math.round((motherDone.value / n) * 100)
})

const babyPct = computed(() => {
  const n = babyVaccinations.value.length
  if (!n) return 0
  return Math.round((babyDone.value / n) * 100)
})

const api = useApi()
const vaccinationLoaded = ref(false)

async function persistVaccination() {
  if (!vaccinationLoaded.value) return
  const mother: Record<string, boolean> = {}
  const baby: Record<string, boolean> = {}
  motherVaccinations.value.forEach(v => {
    mother[String(v.id)] = v.done
  })
  babyVaccinations.value.forEach(v => {
    baby[String(v.id)] = v.done
  })
  try {
    await api.put('maman/vaccination', { mother, baby })
  } catch {
    /* ignore */
  }
}

let persistTimer: ReturnType<typeof setTimeout> | undefined
watch([motherVaccinations, babyVaccinations], () => {
  if (!vaccinationLoaded.value) return
  if (persistTimer) clearTimeout(persistTimer)
  persistTimer = setTimeout(() => {
    persistVaccination()
  }, 450)
}, { deep: true })

onMounted(async () => {
  if (!api.getToken()) {
    await navigateTo('/maman/signin')
    return
  }
  try {
    const data = await api.get<{
      motherVaccinations: MotherVaccination[]
      babyVaccinations: BabyVaccination[]
    }>('maman/vaccination')
    if (data.motherVaccinations?.length) {
      motherVaccinations.value = data.motherVaccinations
    }
    if (data.babyVaccinations?.length) {
      babyVaccinations.value = data.babyVaccinations
    }
    vaccinationLoaded.value = true
  } catch {
    /* pas de sauvegarde automatique si le chargement échoue */
  }
})
</script>
