<script setup lang="ts">
import { ref, reactive, watch } from "vue";
import type { WeightRecord } from "../types";

const props = defineProps<{
  initial?: WeightRecord | null;
}>();

const emit = defineEmits<{
  save: [data: { id?: string; weight: number; date: string; note: string }];
  cancel: [];
}>();

const today = () => new Date().toISOString().slice(0, 10);

const form = reactive({
  weight: props.initial?.weight ?? (undefined as number | undefined),
  date: props.initial?.date ?? today(),
  note: props.initial?.note ?? "",
});

const error = ref("");

watch(
  () => props.initial,
  (v) => {
    if (v) {
      form.weight = v.weight;
      form.date = v.date;
      form.note = v.note;
    }
  },
);

function submit() {
  if (!form.weight || form.weight <= 0 || form.weight > 500) {
    error.value = "请输入合理的体重值(1-500 kg)";
    return;
  }
  if (!form.date) {
    error.value = "请选择日期";
    return;
  }
  error.value = "";
  emit("save", {
    id: props.initial?.id,
    weight: form.weight,
    date: form.date,
    note: form.note,
  });
}
</script>

<template>
  <form @submit.prevent="submit" class="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
    <h3 class="text-sm font-semibold text-gray-600 mb-3">
      {{ initial ? "编辑记录" : "记录体重" }}
    </h3>
    <div class="grid grid-cols-2 gap-3">
      <div>
        <label class="block text-xs text-gray-400 mb-1">体重 (kg)</label>
        <input
          v-model.number="form.weight"
          type="number"
          step="0.1"
          min="1"
          max="500"
          placeholder="68.5"
          class="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>
      <div>
        <label class="block text-xs text-gray-400 mb-1">日期</label>
        <input
          v-model="form.date"
          type="date"
          :max="today()"
          class="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>
    </div>
    <div class="mt-3">
      <label class="block text-xs text-gray-400 mb-1">备注 (可选)</label>
      <input
        v-model="form.note"
        type="text"
        maxlength="50"
        placeholder="例: 运动后测量"
        class="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
      />
    </div>
    <p v-if="error" class="text-xs text-red-500 mt-2">{{ error }}</p>
    <div class="flex gap-2 mt-4">
      <button
        type="submit"
        class="flex-1 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors"
      >
        {{ initial ? "更新" : "保存" }}
      </button>
      <button
        v-if="initial"
        type="button"
        @click="emit('cancel')"
        class="px-4 py-2 border border-gray-200 text-gray-500 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
      >
        取消
      </button>
    </div>
  </form>
</template>
