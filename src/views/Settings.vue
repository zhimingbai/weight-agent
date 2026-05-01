<script setup lang="ts">
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { useWeightStore } from "../stores/weight";

const store = useWeightStore();
const router = useRouter();

const form = reactive({
  startWeight: store.goals.startWeight,
  targetWeight: store.goals.targetWeight,
  height: store.goals.height,
});

const error = ref("");
const saved = ref(false);

function submit() {
  if (form.startWeight <= 0 || form.startWeight > 300) {
    error.value = "起始体重需在1-300kg范围内";
    return;
  }
  if (form.targetWeight <= 0 || form.targetWeight > 300) {
    error.value = "目标体重需在1-300kg范围内";
    return;
  }
  if (form.targetWeight >= form.startWeight) {
    error.value = "目标体重需小于起始体重";
    return;
  }
  if (form.height < 100 || form.height > 250) {
    error.value = "身高需在100-250cm范围内";
    return;
  }
  error.value = "";
  store.setGoals({ ...form });
  saved.value = true;
  setTimeout(() => {
    saved.value = false;
    router.push("/");
  }, 800);
}

function resetData() {
  if (confirm("确定清空所有记录和目标数据？此操作不可恢复。")) {
    localStorage.removeItem("weight-tracker-records");
    localStorage.removeItem("weight-tracker-goals");
    window.location.reload();
  }
}
</script>

<template>
  <div class="space-y-4">
    <h2 class="text-lg font-bold text-gray-800">目标设置</h2>

    <form
      @submit.prevent="submit"
      class="bg-white rounded-xl shadow-sm border border-gray-100 p-4 space-y-4"
    >
      <div>
        <label class="block text-sm text-gray-500 mb-1">起始体重 (kg)</label>
        <input
          v-model.number="form.startWeight"
          type="number"
          step="0.1"
          min="1"
          max="300"
          class="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>
      <div>
        <label class="block text-sm text-gray-500 mb-1">目标体重 (kg)</label>
        <input
          v-model.number="form.targetWeight"
          type="number"
          step="0.1"
          min="1"
          max="300"
          class="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>
      <div>
        <label class="block text-sm text-gray-500 mb-1">身高 (cm)</label>
        <input
          v-model.number="form.height"
          type="number"
          step="0.1"
          min="100"
          max="250"
          class="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>

      <p v-if="error" class="text-xs text-red-500">{{ error }}</p>

      <button
        type="submit"
        class="w-full py-2.5 text-sm font-medium rounded-lg transition-colors"
        :class="
          saved ? 'bg-emerald-500 text-white' : 'bg-primary-600 text-white hover:bg-primary-700'
        "
      >
        {{ saved ? "保存成功 ✓" : "保存设置" }}
      </button>
    </form>

    <!-- 危险操作 -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
      <h3 class="text-sm font-semibold text-gray-600 mb-2">数据管理</h3>
      <p class="text-xs text-gray-400 mb-3">清空所有体重记录和目标数据，此操作不可恢复。</p>
      <button
        @click="resetData"
        class="px-4 py-2 text-sm font-medium text-red-500 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
      >
        清空所有数据
      </button>
    </div>
  </div>
</template>
