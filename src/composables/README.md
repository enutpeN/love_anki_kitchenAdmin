# Composables 使用文档

## useResponsive - 响应式工具

这是一个用于检测设备类型和屏幕尺寸的 Vue3 Composable。

### 功能特性

- 实时监听窗口大小变化
- 自动判断设备类型（手机、平板、桌面）
- 提供多个断点判断
- 自动清理事件监听器

### 断点说明

| 断点 | 屏幕宽度 | 设备类型 |
|-----|---------|---------|
| xs  | < 768px | 手机 |
| sm  | >= 768px && < 992px | 平板 |
| md  | >= 992px && < 1200px | 小屏电脑 |
| lg  | >= 1200px && < 1920px | 大屏电脑 |
| xl  | >= 1920px | 超大屏 |

### 使用示例

```javascript
import { useResponsive } from '@/composables/useResponsive'

export default {
  setup() {
    // 引入响应式工具
    const { isMobile, isTablet, isDesktop, screenWidth, breakpoints } = useResponsive()
    
    // 使用示例
    watch(isMobile, (newVal) => {
      if (newVal) {
        console.log('切换到移动端')
      } else {
        console.log('切换到桌面端')
      }
    })
    
    return {
      isMobile,
      isTablet,
      isDesktop,
      screenWidth,
      breakpoints
    }
  }
}
```

### 在模板中使用

```vue
<template>
  <div>
    <!-- 根据设备类型显示不同内容 -->
    <div v-if="isMobile">移动端内容</div>
    <div v-else-if="isTablet">平板内容</div>
    <div v-else>桌面内容</div>
    
    <!-- 根据断点显示 -->
    <div v-if="breakpoints.xs">超小屏幕</div>
    <div v-if="breakpoints.lg">大屏幕</div>
    
    <!-- 显示当前屏幕宽度 -->
    <p>当前屏幕宽度: {{ screenWidth }}px</p>
  </div>
</template>
```

### 在布局组件中使用

```vue
<script setup>
import { watch } from 'vue'
import { useResponsive } from '@/composables/useResponsive'

const { isMobile, isDesktop } = useResponsive()
const isCollapse = ref(false)

// 监听设备类型变化
watch(isMobile, (newVal) => {
  if (newVal) {
    // 移动端自动折叠侧边栏
    isCollapse.value = true
  } else {
    // 桌面端自动展开侧边栏
    isCollapse.value = false
  }
}, { immediate: true })
</script>
```

### 返回值说明

| 属性 | 类型 | 说明 |
|-----|------|------|
| screenWidth | Ref<number> | 当前屏幕宽度 |
| isMobile | Ref<boolean> | 是否为移动设备 (< 768px) |
| isTablet | Ref<boolean> | 是否为平板设备 (>= 768px && < 992px) |
| isDesktop | Ref<boolean> | 是否为桌面设备 (>= 992px) |
| breakpoints | Ref<object> | 所有断点的判断结果 |

### 最佳实践

1. **在布局组件中使用**
   - 用于控制侧边栏的显示/隐藏
   - 调整导航菜单的样式

2. **在页面组件中使用**
   - 根据屏幕大小调整布局
   - 控制组件的显示数量

3. **与 CSS 媒体查询配合**
   - JavaScript 控制逻辑
   - CSS 控制样式

### 注意事项

- 该 Composable 会自动清理事件监听器
- 使用 immediate: true 选项可以在组件挂载时立即执行
- 建议在顶层组件（如 Layout）中使用，避免重复创建监听器

