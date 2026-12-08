<script setup lang="ts">
import { computed } from "vue";
import { Bar, Pie, Doughnut } from 'vue-chartjs';
import {
    Chart as ChartJS,
    Title, Tooltip, Legend,
    BarElement, ArcElement, CategoryScale, LinearScale,
} from "chart.js"

ChartJS.register(Title, Tooltip, Legend, BarElement, 
    ArcElement, CategoryScale, LinearScale)

const props = withDefaults(defineProps<{
    data: { label: string; value: number}[]
    title?: string
    type?: 'bar' | 'pie' | 'doughnut'
    height?: string
}>(), {
    title: "",
    type: "bar",
    height: "300px",
})

const chartComponent = computed(() => {
    if (props.type === "pie") return Pie
    if (props.type === "doughnut") return Doughnut
    return Bar
})

const chartData = computed(() => ({
    labels: props.data.map(d => d.label),
    datasets: [{
        label: props.title,
        data: props.data.map(d => d.value),
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
    }],
}))

const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: props.type !== 'bar' },
    title: { display: !!props.title, text: props.title },
  },
  scales: props.type === 'bar' ? { y: { beginAtZero: true } } : undefined,
}))
</script>

<template>
    <div :style="{ height: props.height }">
        <component :is="chartComponent" :data="chartData" :options="chartOptions" />
    </div>
</template>