<script setup lang="ts">
import CategoryChart from '~/components/CategoryChart.vue'
import TimeChart from '~/components/TimeChart.vue'

const config = useRuntimeConfig()
const stats = ref<any>(null)
const days = ref(7)

async function load() {
  stats.value = await $fetch(`${config.public.apiBase}/api/v1/stats?days=${days.value}`)
}
onMounted(load)
watch(days, load)

// One normalizer per category — same shape, different key
const toPairs = (rows: any[], key: string) =>
  (rows ?? []).map(r => ({ label: r[key], value: r.views }))

const osPairs = computed(() => toPairs(stats.value?.topOS, 'os'))
const browserPairs = computed(() => toPairs(stats.value?.topBrowsers, 'browser'))
const countryPairs = computed(() => toPairs(stats.value?.topCountries, 'country'))
const devicePairs = computed(() => toPairs(stats.value?.topDevices, 'device_type'))
const vendorPairs = computed(() => toPairs(stats.value?.topVendors, 'device_vendor'))
const referrerPairs = computed(() => toPairs(stats.value?.topReferrers, 'referrer'))

// Line series
const pageviewSeries = computed(() =>
  (stats.value?.pageviews ?? []).map((d: any) => ({ date: d.date, value: d.views }))
)
const visitorSeries = computed(() =>
  (stats.value?.uniqueVisitors ?? []).map((d: any) => ({ date: d.date, value: d.visitors }))
)
</script>

<template>
  <div>
    <select v-model="days">
      <option :value="7">7 days</option>
      <option :value="30">30 days</option>
      <option :value="90">90 days</option>
    </select>

    <div class="grid">
      <TimeChart :data="pageviewSeries" title="Pageviews" color="rgba(54,162,235,1)" />
      <TimeChart :data="visitorSeries" title="Unique Visitors" color="rgba(255,99,132,1)" />
    </div>

    <div class="grid">
      <CategoryChart :data="osPairs" title="OS" type="doughnut" />
      <CategoryChart :data="browserPairs" title="Browsers" type="bar" />
      <CategoryChart :data="countryPairs" title="Countries" type="bar" />
      <CategoryChart :data="devicePairs" title="Devices" type="pie" />
      <CategoryChart :data="vendorPairs" title="Vendors" type="bar" />
      <CategoryChart :data="referrerPairs" title="Referrers" type="bar" />
    </div>
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}
</style>