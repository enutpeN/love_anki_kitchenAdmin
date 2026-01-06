# 移动端适配指南

本项目已完成移动端全面适配，以下是使用指南和技术细节。

## 📱 已适配页面

### 1. 登录页面 (Login.vue)
- ✅ 毛玻璃卡片效果
- ✅ 左右布局改为上下布局
- ✅ 插画区域自动缩放
- ✅ 表单输入框适配触摸操作

### 2. 主布局 (MainLayout.vue)
- ✅ 侧边栏抽屉式设计
- ✅ 移动端自动折叠侧边栏
- ✅ 点击遮罩层关闭侧边栏
- ✅ 菜单点击后自动关闭
- ✅ 顶栏压缩显示
- ✅ 面包屑自适应隐藏

### 3. 仪表盘 (Dashboard.vue)
- ✅ 卡片网格自适应
- ✅ 图表高度自动调整
- ✅ 表格字体大小优化
- ✅ 统计数据响应式布局

### 4. 菜品管理 (Dishes.vue)
- ✅ 网格布局自适应
- ✅ 搜索栏堆叠显示
- ✅ 卡片单列显示
- ✅ 对话框全屏优化

## 🔧 核心技术

### 响应式工具 (useResponsive)

位置：`src/composables/useResponsive.js`

```javascript
import { useResponsive } from '@/composables/useResponsive'

const { isMobile, isTablet, isDesktop, screenWidth, breakpoints } = useResponsive()
```

### 断点体系

| 断点 | 宽度范围 | 设备类型 | 用途 |
|-----|---------|---------|------|
| xs  | < 768px | 手机 | 单列布局 |
| sm  | 768px - 992px | 平板 | 2列布局 |
| md  | 992px - 1200px | 小屏电脑 | 3列布局 |
| lg  | 1200px - 1920px | 大屏电脑 | 4列布局 |
| xl  | >= 1920px | 超大屏 | 5+列布局 |

## 💡 使用示例

### 1. 在新页面中使用响应式工具

```vue
<template>
  <div class="my-page">
    <!-- 移动端显示简化版 -->
    <div v-if="isMobile" class="mobile-view">
      <h2>移动端界面</h2>
    </div>
    
    <!-- 桌面端显示完整版 -->
    <div v-else class="desktop-view">
      <h2>桌面端界面</h2>
    </div>
  </div>
</template>

<script setup>
import { useResponsive } from '@/composables/useResponsive'

const { isMobile, isTablet, isDesktop } = useResponsive()
</script>

<style scoped>
/* 基础样式 */
.my-page {
  padding: 24px;
}

/* 移动端样式 */
@media (max-width: 768px) {
  .my-page {
    padding: 16px;
  }
}

/* 小屏幕样式 */
@media (max-width: 576px) {
  .my-page {
    padding: 12px;
  }
}
</style>
```

### 2. 响应式网格布局

```vue
<template>
  <el-row :gutter="isMobile ? 12 : 20">
    <el-col :xs="24" :sm="12" :md="8" :lg="6">
      <el-card>卡片内容</el-card>
    </el-col>
  </el-row>
</template>

<script setup>
import { useResponsive } from '@/composables/useResponsive'
const { isMobile } = useResponsive()
</script>
```

### 3. 动态控制侧边栏

```vue
<script setup>
import { ref, watch } from 'vue'
import { useResponsive } from '@/composables/useResponsive'

const { isMobile } = useResponsive()
const isCollapse = ref(false)

// 监听设备变化
watch(isMobile, (mobile) => {
  isCollapse.value = mobile // 移动端自动折叠
}, { immediate: true })
</script>
```

## 🎨 CSS 最佳实践

### 1. 移动优先原则

```css
/* 默认（移动端）样式 */
.container {
  padding: 16px;
  font-size: 14px;
}

/* 桌面端样式 */
@media (min-width: 768px) {
  .container {
    padding: 24px;
    font-size: 16px;
  }
}
```

### 2. 常用媒体查询

```css
/* 手机 */
@media (max-width: 768px) {
  /* 样式 */
}

/* 平板 */
@media (min-width: 768px) and (max-width: 992px) {
  /* 样式 */
}

/* 桌面 */
@media (min-width: 992px) {
  /* 样式 */
}
```

### 3. 触摸友好设计

```css
/* 增大触摸目标 */
.button {
  min-height: 44px; /* iOS 推荐最小 44px */
  padding: 12px 24px;
}

/* 移除 hover 效果 */
@media (hover: none) {
  .button:hover {
    /* 移动端不需要 hover */
  }
}
```

## 📋 移动端适配清单

为新页面添加移动端适配时，请确保：

- [ ] 使用 `useResponsive` 工具
- [ ] 添加响应式媒体查询
- [ ] 测试 xs、sm、md 断点
- [ ] 优化触摸操作
- [ ] 调整字体大小
- [ ] 压缩卡片间距
- [ ] 简化复杂布局
- [ ] 测试横竖屏切换

## 🧪 测试建议

### 浏览器开发工具测试

1. Chrome DevTools 设备模拟
   - iPhone SE (375px)
   - iPhone 12 Pro (390px)
   - iPad (768px)
   - iPad Pro (1024px)

2. 响应式模式
   - 拖动调整宽度
   - 测试断点切换

### 真机测试

- iOS Safari
- Android Chrome
- 微信内置浏览器

## 🚀 性能优化

### 1. 条件加载

```vue
<script setup>
import { useResponsive } from '@/composables/useResponsive'
const { isMobile } = useResponsive()

// 移动端不加载大型组件
const HeavyComponent = isMobile.value 
  ? null 
  : defineAsyncComponent(() => import('./HeavyComponent.vue'))
</script>
```

### 2. 图片优化

```vue
<template>
  <!-- 移动端加载小图 -->
  <img 
    :src="isMobile ? smallImage : largeImage" 
    alt="响应式图片"
  >
</template>
```

## 📞 技术支持

如遇到移动端适配问题：

1. 检查 `useResponsive` 是否正确引入
2. 确认媒体查询断点是否正确
3. 使用浏览器开发工具调试
4. 查看控制台错误信息

## 🔄 后续优化

计划中的优化项：

- [ ] PWA 支持
- [ ] 触摸手势优化
- [ ] 暗黑模式适配
- [ ] 更多动画效果
- [ ] 离线缓存

