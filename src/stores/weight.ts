import { defineStore } from "pinia";
import { ref, computed, watch } from "vue";
import type { WeightRecord, Goals } from "../types";

const STORAGE_KEY_RECORDS = "weight-tracker-records";
const STORAGE_KEY_GOALS = "weight-tracker-goals";

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full */
  }
}

export const useWeightStore = defineStore("weight", () => {
  const records = ref<WeightRecord[]>(loadFromStorage(STORAGE_KEY_RECORDS, []));
  const goals = ref<Goals>(
    loadFromStorage(STORAGE_KEY_GOALS, { startWeight: 80, targetWeight: 65, height: 170 }),
  );

  watch(records, (v) => saveToStorage(STORAGE_KEY_RECORDS, v), { deep: true });
  watch(goals, (v) => saveToStorage(STORAGE_KEY_GOALS, v), { deep: true });

  const sortedRecords = computed(() =>
    [...records.value].sort((a, b) => a.date.localeCompare(b.date)),
  );

  const currentWeight = computed(() => {
    if (sortedRecords.value.length === 0) return goals.value.startWeight;
    return sortedRecords.value[sortedRecords.value.length - 1].weight;
  });

  const bmi = computed(() => {
    const h = goals.value.height / 100;
    return Math.round((currentWeight.value / (h * h)) * 10) / 10;
  });

  const bmiLevel = computed(() => {
    const v = bmi.value;
    if (v < 18.5) return { label: "偏瘦", color: "text-amber-500" };
    if (v < 24) return { label: "正常", color: "text-emerald-500" };
    if (v < 28) return { label: "偏胖", color: "text-orange-500" };
    return { label: "肥胖", color: "text-red-500" };
  });

  const totalLost = computed(
    () => Math.round((goals.value.startWeight - currentWeight.value) * 10) / 10,
  );

  const needToLose = computed(() => goals.value.startWeight - goals.value.targetWeight);

  const progress = computed(() => {
    if (needToLose.value <= 0) return 100;
    const p = (totalLost.value / needToLose.value) * 100;
    return Math.min(100, Math.max(0, Math.round(p)));
  });

  const filterRecords = (period: "all" | "week" | "month") => {
    if (period === "all") return sortedRecords.value;
    const now = new Date();
    const start = new Date();
    if (period === "week") start.setDate(now.getDate() - 7);
    if (period === "month") start.setMonth(now.getMonth() - 1);
    const cutoff = start.toISOString().slice(0, 10);
    return sortedRecords.value.filter((r) => r.date >= cutoff);
  };

  function addRecord(record: WeightRecord) {
    records.value.push(record);
  }

  function updateRecord(id: string, data: Omit<WeightRecord, "id">) {
    const idx = records.value.findIndex((r) => r.id === id);
    if (idx !== -1) records.value[idx] = { id, ...data };
  }

  function deleteRecord(id: string) {
    records.value = records.value.filter((r) => r.id !== id);
  }

  function setGoals(g: Goals) {
    goals.value = { ...g };
  }

  return {
    records,
    goals,
    sortedRecords,
    currentWeight,
    bmi,
    bmiLevel,
    totalLost,
    needToLose,
    progress,
    filterRecords,
    addRecord,
    updateRecord,
    deleteRecord,
    setGoals,
  };
});
