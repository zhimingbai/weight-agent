<script setup lang="ts">
import { ref, computed } from "vue";
import { useWeightStore } from "../stores/weight";
import RecordForm from "../components/RecordForm.vue";
import type { WeightRecord } from "../types";

const store = useWeightStore();

const period = ref<"all" | "week" | "month">("all");
const editingRecord = ref<WeightRecord | null>(null);

const filteredRecords = computed(() => {
  const recs = store.filterRecords(period.value);
  return [...recs].reverse();
});

const periods = [
  { value: "all" as const, label: "全部" },
  { value: "week" as const, label: "本周" },
  { value: "month" as const, label: "本月" },
];

function onSave(data: { id?: string; weight: number; date: string; note: string }) {
  if (data.id) {
    store.updateRecord(data.id, { weight: data.weight, date: data.date, note: data.note });
    editingRecord.value = null;
  }
}

function onDelete(id: string) {
  if (confirm("确定删除该条记录？")) {
    store.deleteRecord(id);
  }
}
</script>

<template>
  <div class="space-y-4">
    <h2 class="text-lg font-bold text-gray-800">历史记录</h2>

    <!-- 筛选标签 -->
    <div class="flex gap-2">
      <button
        v-for="p in periods"
        :key="p.value"
        @click="period = p.value"
        class="px-4 py-1.5 text-sm font-medium rounded-full transition-colors"
        :class="
          period === p.value
            ? 'bg-primary-600 text-white'
            : 'bg-white text-gray-500 border border-gray-200 hover:border-primary-300'
        "
      >
        {{ p.label }}
      </button>
    </div>

    <!-- 编辑表单 -->
    <RecordForm
      v-if="editingRecord"
      :initial="editingRecord"
      @save="onSave"
      @cancel="editingRecord = null"
    />

    <!-- 记录列表 -->
    <div v-if="filteredRecords.length === 0" class="text-center py-16 text-gray-400 text-sm">
      暂无该时间段的记录
    </div>
    <div
      v-else
      class="bg-white rounded-xl shadow-sm border border-gray-100 divide-y divide-gray-50"
    >
      <div
        v-for="r in filteredRecords"
        :key="r.id"
        class="flex items-center justify-between px-4 py-3"
      >
        <div class="flex items-center gap-3">
          <div class="text-center w-12">
            <p class="text-xs text-gray-400">{{ r.date.slice(5) }}</p>
          </div>
          <div>
            <p class="text-sm font-semibold text-gray-700">{{ r.weight }} kg</p>
            <p v-if="r.note" class="text-xs text-gray-400 mt-0.5">{{ r.note }}</p>
          </div>
        </div>
        <div class="flex gap-2">
          <button
            @click="editingRecord = r"
            class="px-2.5 py-1 text-xs text-gray-400 hover:text-primary-600 transition-colors"
          >
            编辑
          </button>
          <button
            @click="onDelete(r.id)"
            class="px-2.5 py-1 text-xs text-gray-400 hover:text-red-500 transition-colors"
          >
            删除
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
