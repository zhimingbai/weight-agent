<script setup lang="ts">
import { computed } from "vue";
import { use } from "echarts/core";
import { LineChart } from "echarts/charts";
import { GridComponent, TooltipComponent, MarkLineComponent } from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";
import VChart from "vue-echarts";
import type { WeightRecord } from "../types";

use([LineChart, GridComponent, TooltipComponent, MarkLineComponent, CanvasRenderer]);

const props = defineProps<{
  records: WeightRecord[];
  targetWeight: number;
}>();

const sorted = computed(() => [...props.records].sort((a, b) => a.date.localeCompare(b.date)));

const option = computed(() => {
  const dates = sorted.value.map((r) => r.date);
  const weights = sorted.value.map((r) => r.weight);

  const allVals = [...weights, props.targetWeight];
  const min = Math.min(...allVals);
  const max = Math.max(...allVals);
  const pad = Math.max((max - min) * 0.15, 1);

  return {
    grid: { left: 44, right: 16, top: 20, bottom: 32 },
    xAxis: {
      type: "category",
      data: dates,
      axisLabel: {
        formatter: (v: string) => v.slice(5),
        color: "#94a3b8",
        fontSize: 10,
      },
      axisLine: { show: false },
      axisTick: { show: false },
    },
    yAxis: {
      type: "value",
      min: Math.floor(min - pad),
      max: Math.ceil(max + pad),
      splitLine: { lineStyle: { color: "#f1f5f9" } },
      axisLabel: { color: "#94a3b8", fontSize: 10 },
    },
    tooltip: {
      trigger: "axis",
      backgroundColor: "#fff",
      borderColor: "#e2e8f0",
      borderWidth: 1,
      textStyle: { color: "#334155", fontSize: 12 },
      formatter: (params: unknown) => {
        const p = (params as Array<{ axisValue: string; value: number }>)[0];
        return `<div style="font-weight:600;margin-bottom:2px">${p.axisValue}</div>
          <div>体重: <b>${p.value} kg</b></div>`;
      },
    },
    series: [
      {
        type: "line",
        data: weights,
        smooth: 0.4,
        symbol: "circle",
        symbolSize: 7,
        showSymbol: true,
        lineStyle: { color: "#3b82f6", width: 2 },
        itemStyle: {
          color: "#fff",
          borderColor: "#3b82f6",
          borderWidth: 2,
        },
        areaStyle: {
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: "rgba(59,130,246,0.15)" },
              { offset: 1, color: "rgba(59,130,246,0.02)" },
            ],
          },
        },
        markLine: {
          silent: true,
          symbol: "none",
          lineStyle: { color: "#f59e0b", type: "dashed", width: 1.5 },
          label: {
            formatter: `目标 ${props.targetWeight}kg`,
            color: "#f59e0b",
            fontSize: 10,
            position: "insideEndTop",
          },
          data: [{ yAxis: props.targetWeight }],
        },
      },
    ],
  };
});

// 添加一个方法来手动触发图表重绘，以防万一
defineExpose({
  forceResize: () => {
    // 这里可以添加强制重绘逻辑，如果需要的话
  },
});
</script>

<template>
  <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
    <h3 class="text-sm font-semibold text-gray-600 mb-3">体重趋势</h3>
    <div v-if="records.length === 0" class="text-center py-12 text-gray-400 text-sm">
      暂无数据，请先记录体重
    </div>
    <div v-else class="w-full h-64">
      <VChart :option="option" autoresize />
    </div>
  </div>
</template>
