<script setup lang="ts">
import { computed } from 'vue'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title, Tooltip, Legend,
  LineElement, PointElement, CategoryScale, LinearScale, Filler,
} from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, LineElement, PointElement, CategoryScale, LinearScale, Filler)

const props = withDefaults(defineProps<{
  data: { date: string; value: number }[]
  title?: string
  color?: string
  height?: string
}>(), {
  title: '',
  color: 'rgba(75, 192, 192, 1)',
  height: '300px',
})

const chartData = computed(() => ({
  labels: props.data.map(d => d.date),
  datasets: [{
    label: props.title,
    data: props.data.map(d => d.value),
    borderColor: props.color,
    backgroundColor: props.color.replace('1)', '0.2)'),
    fill: true,
    tension: 0.3,
    pointRadius: 2,
  }],
}))

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    title: { display: true, text: props.title },
  },
  scales: { y: { beginAtZero: true } },
}
</script>

<template>
  <div :style="{ height: props.height }">
    <Line :data="chartData" :options="chartOptions" />
  </div>
</template>