<script setup lang="ts">
defineProps<{
  label: string;
  value: string;
  unit?: string;
  icon: string;
  color: "blue" | "emerald" | "amber" | "violet" | "rose";
}>();

const colorMap: Record<string, { bg: string; icon: string }> = {
  blue: { bg: "bg-primary-50", icon: "text-primary-600" },
  emerald: { bg: "bg-emerald-50", icon: "text-emerald-600" },
  amber: { bg: "bg-amber-50", icon: "text-amber-600" },
  violet: { bg: "bg-violet-50", icon: "text-violet-600" },
  rose: { bg: "bg-rose-50", icon: "text-rose-600" },
};
</script>

<template>
  <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex items-center gap-3">
    <div
      class="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
      :class="colorMap[color].bg"
    >
      <svg
        class="w-5 h-5"
        :class="colorMap[color].icon"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        stroke-width="2"
      >
        <path stroke-linecap="round" stroke-linejoin="round" :d="icon" />
      </svg>
    </div>
    <div class="min-w-0">
      <p class="text-xs text-gray-400 font-medium">{{ label }}</p>
      <p class="text-lg font-bold text-gray-800">
        {{ value
        }}<span v-if="unit" class="text-xs text-gray-400 font-normal ml-0.5">{{ unit }}</span>
      </p>
    </div>
  </div>
</template>
