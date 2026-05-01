<script setup lang="ts">
import { ref, computed } from "vue";
import { useWeightStore } from "../stores/weight";
import RecordForm from "../components/RecordForm.vue";
import WeightChart from "../components/WeightChart.vue";
import StatCard from "../components/StatCard.vue";
import type { WeightRecord } from "../types";

const store = useWeightStore();

const editingRecord = ref<WeightRecord | null>(null);
const showForm = ref(false);

const recentRecords = computed(() => store.sortedRecords.slice(-5).reverse());

function onSave(data: { id?: string; weight: number; date: string; note: string }) {
  if (data.id) {
    store.updateRecord(data.id, { weight: data.weight, date: data.date, note: data.note });
    editingRecord.value = null;
  } else {
    store.addRecord({
      id: Date.now().toString(),
      weight: data.weight,
      date: data.date,
      note: data.note,
    });
    showForm.value = false;
  }
}

function onEdit(record: WeightRecord) {
  editingRecord.value = record;
  showForm.value = false;
}

function onDelete(id: string) {
  if (confirm("确定删除该条记录？")) {
    store.deleteRecord(id);
  }
}
</script>

<template>
  <div class="space-y-4">
    <!-- 统计卡片 -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
      <StatCard
        label="当前体重"
        :value="String(store.currentWeight)"
        unit="kg"
        icon="M3 6l3 1m0 0l-3 9a5 5 0 006 0l-3-9zm6-1l3 1m0 0l-3 9a5 5 0 006 0l-3-9z"
        color="blue"
      />
      <StatCard
        :label="`BMI · ${store.bmiLevel.label}`"
        :value="String(store.bmi)"
        icon="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
        :color="
          store.bmi < 18.5
            ? 'amber'
            : store.bmi < 24
              ? 'emerald'
              : store.bmi < 28
                ? 'amber'
                : 'rose'
        "
      />
      <StatCard
        label="已减"
        :value="store.totalLost >= 0 ? `-${store.totalLost}` : `+${Math.abs(store.totalLost)}`"
        unit="kg"
        icon="M19 14l-7 7m0 0l-7-7m7 7V3"
        :color="store.totalLost >= 0 ? 'emerald' : 'rose'"
      />
      <StatCard
        label="目标进度"
        :value="`${store.progress}%`"
        icon="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        :color="store.progress >= 100 ? 'emerald' : 'blue'"
      />
    </div>

    <!-- 进度条 -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
      <div class="flex justify-between items-center mb-2">
        <span class="text-xs text-gray-400"
          >目标：{{ store.goals.startWeight }}kg → {{ store.goals.targetWeight }}kg</span
        >
        <span class="text-xs font-semibold text-primary-600">{{ store.progress }}%</span>
      </div>
      <div class="h-2.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          class="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full transition-all duration-500"
          :style="{ width: `${store.progress}%` }"
        />
      </div>
    </div>

    <!-- 图表 -->
    <WeightChart :records="store.sortedRecords" :target-weight="store.goals.targetWeight" />

    <!-- 记录表单 -->
    <div v-if="!editingRecord && !showForm">
      <button
        @click="showForm = true"
        class="w-full py-3 bg-primary-600 text-white text-sm font-medium rounded-xl hover:bg-primary-700 transition-colors shadow-sm"
      >
        + 记录今日体重
      </button>
    </div>
    <RecordForm v-if="showForm" @save="onSave" @cancel="showForm = false" />
    <RecordForm
      v-if="editingRecord"
      :initial="editingRecord"
      @save="onSave"
      @cancel="editingRecord = null"
    />

    <!-- 最近记录 -->
    <div
      v-if="recentRecords.length"
      class="bg-white rounded-xl shadow-sm border border-gray-100 p-4"
    >
      <div class="flex items-center justify-between mb-3">
        <h3 class="text-sm font-semibold text-gray-600">最近记录</h3>
        <RouterLink to="/history" class="text-xs text-primary-600 hover:underline"
          >查看全部 →</RouterLink
        >
      </div>
      <div class="divide-y divide-gray-50">
        <div
          v-for="r in recentRecords"
          :key="r.id"
          class="flex items-center justify-between py-2.5"
        >
          <div class="flex items-center gap-3">
            <span class="text-xs text-gray-400 w-12">{{ r.date.slice(5) }}</span>
            <span class="text-sm font-semibold text-gray-700">{{ r.weight }} kg</span>
            <span v-if="r.note" class="text-xs text-gray-400 truncate max-w-[120px]">{{
              r.note
            }}</span>
          </div>
          <div class="flex gap-1">
            <button
              @click="onEdit(r)"
              class="px-2 py-1 text-xs text-gray-400 hover:text-primary-600 transition-colors"
            >
              编辑
            </button>
            <button
              @click="onDelete(r.id)"
              class="px-2 py-1 text-xs text-gray-400 hover:text-red-500 transition-colors"
            >
              删除
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
