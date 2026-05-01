# 减重记录 · Weight Tracker

追踪每日体重变化、管理减重目标的单页面应用，数据基于浏览器 localStorage 本地持久化，无需后端。

## 在线预览

访问 [https://zhimingbai.github.io/weight-agent/#/](https://zhimingbai.github.io/weight-agent/#/) 直接体验。

## 功能

- **数据看板** — 当前体重、BMI 指数（含偏瘦/正常/偏胖/肥胖分级）、已减重量、目标进度条
- **趋势图表** — ECharts 平滑折线图 + 面积渐变填充 + 目标虚线标记，鼠标悬停查看详情
- **体重记录** — 添加/编辑/删除每日体重数据，支持日期和备注
- **历史管理** — 按全部/本周/本月筛选记录，支持批量编辑和删除
- **目标设置** — 自定义起始体重、目标体重和身高，自动计算 BMI 与进度
- **响应式设计** — PC 端顶部蓝色导航栏，移动端底部标签栏

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | Vue 3 + TypeScript |
| 构建 | Vite 8 |
| 包管理 | pnpm |
| CSS | Tailwind CSS v4 |
| 图表 | ECharts + vue-echarts |
| 状态管理 | Pinia（localStorage 自动同步） |
| 路由 | Vue Router 4（Hash 模式） |
| 开发工具 | oxlint (lint) + oxfmt (format) + vue-tsc (typecheck) + vite-plugin-vue-devtools |

## 快速开始

```bash
pnpm install    # 安装依赖
pnpm dev        # 启动开发服务器
pnpm build      # 类型检查 + 生产构建
pnpm preview    # 预览生产构建
```

### 开发工具

```bash
pnpm lint       # oxlint 代码检查
pnpm fmt        # oxfmt 格式检查
pnpm fmt:fix    # oxfmt 自动格式化
pnpm typecheck  # vue-tsc 类型检查
pnpm check      # 类型检查 + 代码检查 (构建前验证)
```

## 项目结构

```
src/
├── types/index.ts        # WeightRecord, Goals 类型定义
├── stores/weight.ts      # Pinia store，全部状态管理 + localStorage 持久化
├── router/index.ts       # 3 路由 (/, /history, /settings) 懒加载
├── views/
│   ├── Home.vue          # 数据看板 + 趋势图 + 快速录入 + 最近记录
│   ├── History.vue       # 历史记录（全部/本周/本月筛选）
│   └── Settings.vue      # 减重目标设置 + 数据清空
├── components/
│   ├── StatCard.vue      # 统计数字卡片
│   ├── WeightChart.vue   # ECharts 体重趋势图
│   └── RecordForm.vue    # 体重录入/编辑表单
├── App.vue               # 布局（响应式导航 + 路由视图）
├── main.ts               # 入口
└── style.css             # Tailwind v4 + 蓝色主题色定义
```

## 使用说明

1. 进入「设置」页面，输入起始体重、目标体重和身高
2. 回到首页，在表单中输入当日体重和日期，点击保存
3. 首页展示 4 张统计卡片（当前体重、BMI、已减、进度）和趋势图表
4. 切换到「历史」页面，按全部/本周/本月筛选，可编辑或删除记录

## 主题

蓝色系（`primary-500: #3b82f6`），通过 Tailwind CSS v4 的 `@theme` 指令在 `src/style.css` 中定义，覆盖 `primary-50` 至 `primary-950` 全梯度。
