<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const tabs = [
  {
    path: "/",
    label: "首页",
    icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1",
  },
  { path: "/history", label: "历史", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
  {
    path: "/settings",
    label: "设置",
    icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z",
  },
];

const activeTab = computed(() => tabs.findIndex((t) => t.path === route.path));
</script>

<template>
  <div class="flex flex-col h-dvh bg-gray-50">
    <!-- PC 顶部导航 -->
    <header
      class="hidden md:flex items-center justify-between px-6 py-3 bg-primary-600 text-white shadow-md shrink-0"
    >
      <h1 class="text-lg font-bold tracking-wide">减重记录</h1>
      <nav class="flex gap-1">
        <RouterLink
          v-for="tab in tabs"
          :key="tab.path"
          :to="tab.path"
          class="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          :class="route.path === tab.path ? 'bg-white/20' : 'hover:bg-white/10'"
        >
          {{ tab.label }}
        </RouterLink>
      </nav>
    </header>

    <!-- 主内容 -->
    <main class="flex-1 overflow-y-auto pb-16 md:pb-0">
      <div class="max-w-2xl mx-auto px-4 py-4 md:py-6">
        <RouterView v-slot="{ Component }">
          <Transition name="fade" mode="out-in">
            <component :is="Component" />
          </Transition>
        </RouterView>
      </div>
    </main>

    <!-- 移动端底部导航 -->
    <nav
      class="md:hidden fixed bottom-0 inset-x-0 bg-white border-t border-gray-200 flex z-30 shadow-lg"
    >
      <RouterLink
        v-for="(tab, i) in tabs"
        :key="tab.path"
        :to="tab.path"
        class="flex-1 flex flex-col items-center justify-center py-1.5 text-xs font-medium transition-colors"
        :class="activeTab === i ? 'text-primary-600' : 'text-gray-400'"
      >
        <svg
          class="w-5 h-5 mb-0.5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="1.5"
        >
          <path stroke-linecap="round" stroke-linejoin="round" :d="tab.icon" />
        </svg>
        {{ tab.label }}
      </RouterLink>
    </nav>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
