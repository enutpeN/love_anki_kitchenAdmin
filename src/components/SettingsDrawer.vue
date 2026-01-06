<template>
  <el-drawer
    v-model="visible"
    title="主题风格"
    direction="rtl"
    size="380px"
    :close-on-press-escape="true"
    class="settings-drawer"
  >
    <!-- 主题风格 -->
    <div class="settings-section">
      <div class="section-title">主题风格</div>
      <div class="theme-options">
        <div 
          class="theme-card"
          :class="{ active: settings.theme === 'light' }"
          @click="changeTheme('light')"
        >
          <div class="theme-preview light-theme">
            <div class="preview-header"></div>
            <div class="preview-sidebar"></div>
            <div class="preview-content"></div>
          </div>
          <div class="theme-name">浅色</div>
        </div>
        
        <div 
          class="theme-card"
          :class="{ active: settings.theme === 'dark' }"
          @click="changeTheme('dark')"
        >
          <div class="theme-preview dark-theme">
            <div class="preview-header"></div>
            <div class="preview-sidebar"></div>
            <div class="preview-content"></div>
          </div>
          <div class="theme-name">深色</div>
        </div>
        
        <div 
          class="theme-card"
          :class="{ active: settings.theme === 'system' }"
          @click="changeTheme('system')"
        >
          <div class="theme-preview system-theme">
            <div class="preview-header"></div>
            <div class="preview-sidebar"></div>
            <div class="preview-content"></div>
          </div>
          <div class="theme-name">系统</div>
        </div>
      </div>
    </div>

    <!-- 菜单布局 -->
    <div class="settings-section">
      <div class="section-title">菜单布局</div>
      <div class="layout-options">
        <div 
          class="layout-card"
          :class="{ active: settings.layout === 'vertical' }"
          @click="changeLayout('vertical')"
        >
          <div class="layout-preview vertical-layout">
            <div class="preview-sidebar"></div>
            <div class="preview-main"></div>
          </div>
          <div class="layout-name">垂直</div>
        </div>
        
        <div 
          class="layout-card"
          :class="{ active: settings.layout === 'horizontal' }"
          @click="changeLayout('horizontal')"
        >
          <div class="layout-preview horizontal-layout">
            <div class="preview-header"></div>
            <div class="preview-content"></div>
          </div>
          <div class="layout-name">水平</div>
        </div>
        
        <div 
          class="layout-card"
          :class="{ active: settings.layout === 'mix' }"
          @click="changeLayout('mix')"
        >
          <div class="layout-preview mix-layout">
            <div class="preview-header"></div>
            <div class="preview-sidebar"></div>
            <div class="preview-content"></div>
          </div>
          <div class="layout-name">混合</div>
        </div>
        
        <div 
          class="layout-card"
          :class="{ active: settings.layout === 'columns' }"
          @click="changeLayout('columns')"
        >
          <div class="layout-preview columns-layout">
            <div class="preview-sidebar"></div>
            <div class="preview-submenu"></div>
            <div class="preview-content"></div>
          </div>
          <div class="layout-name">双列</div>
        </div>
      </div>
    </div>

    <!-- 菜单风格 -->
    <div class="settings-section">
      <div class="section-title">菜单风格</div>
      <div class="menu-style-options">
        <div 
          class="menu-style-card"
          :class="{ active: settings.menuStyle === 'default' }"
          @click="changeMenuStyle('default')"
        >
          <div class="menu-style-preview default-style">
            <div class="menu-item"></div>
            <div class="menu-item"></div>
            <div class="menu-item"></div>
          </div>
        </div>
        
        <div 
          class="menu-style-card"
          :class="{ active: settings.menuStyle === 'round' }"
          @click="changeMenuStyle('round')"
        >
          <div class="menu-style-preview round-style">
            <div class="menu-item"></div>
            <div class="menu-item"></div>
            <div class="menu-item"></div>
          </div>
        </div>
        
        <div 
          class="menu-style-card"
          :class="{ active: settings.menuStyle === 'card' }"
          @click="changeMenuStyle('card')"
        >
          <div class="menu-style-preview card-style">
            <div class="menu-item"></div>
            <div class="menu-item"></div>
            <div class="menu-item"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- 系统主题色 -->
    <div class="settings-section">
      <div class="section-title">系统主题色</div>
      <div class="color-options">
        <div 
          v-for="color in themeColors"
          :key="color.value"
          class="color-item"
          :class="{ active: settings.themeColor === color.value }"
          :style="{ backgroundColor: color.value }"
          @click="changeThemeColor(color.value)"
        >
          <el-icon v-if="settings.themeColor === color.value" :size="16" color="#fff">
            <Check />
          </el-icon>
        </div>
      </div>
    </div>

    <!-- 盒子样式 -->
    <div class="settings-section">
      <div class="section-title">盒子样式</div>
      <div class="box-style-options">
        <div 
          class="box-style-card"
          :class="{ active: settings.boxStyle === 'border' }"
          @click="changeBoxStyle('border')"
        >
          <div class="box-style-icon">
            <div class="box-border"></div>
          </div>
          <div class="box-style-name">边框</div>
        </div>
        
        <div 
          class="box-style-card"
          :class="{ active: settings.boxStyle === 'shadow' }"
          @click="changeBoxStyle('shadow')"
        >
          <div class="box-style-icon">
            <div class="box-shadow"></div>
          </div>
          <div class="box-style-name">阴影</div>
        </div>
      </div>
    </div>

    <!-- 容器宽度 -->
    <div class="settings-section">
      <div class="section-title">容器宽度</div>
      <div class="width-options">
        <div 
          class="width-card"
          :class="{ active: settings.containerWidth === 'fluid' }"
          @click="changeContainerWidth('fluid')"
        >
          <div class="width-icon">
            <el-icon><DCaret /></el-icon>
          </div>
          <div class="width-name">铺满</div>
        </div>
        
        <div 
          class="width-card"
          :class="{ active: settings.containerWidth === 'fixed' }"
          @click="changeContainerWidth('fixed')"
        >
          <div class="width-icon">
            <el-icon><Remove /></el-icon>
          </div>
          <div class="width-name">定宽</div>
        </div>
      </div>
    </div>

    <!-- 基础配置 -->
    <div class="settings-section">
      <div class="section-title">基础配置</div>
      <div class="config-options">
        <div class="config-item">
          <span class="config-label">开启多标签栏</span>
          <el-switch v-model="settings.showTabs" />
        </div>
        
        <div class="config-item">
          <span class="config-label">侧边栏开启手风琴模式</span>
          <el-switch v-model="settings.accordion" />
        </div>
        
        <div class="config-item">
          <span class="config-label">显示查看侧边栏按钮</span>
          <el-switch v-model="settings.showSidebarButton" />
        </div>
        
        <div class="config-item">
          <span class="config-label">显示快速进入口</span>
          <el-switch v-model="settings.showQuickEntry" />
        </div>
      </div>
    </div>
  </el-drawer>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { Check, DCaret, Remove } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { applyThemeColor } from '@/utils/theme'
import { useLayoutStore } from '@/stores/layout'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue'])

const visible = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

// 使用 layout store
const layoutStore = useLayoutStore()

// 设置状态
const settings = ref({
  theme: layoutStore.themeMode,
  layout: layoutStore.layoutMode,
  menuStyle: layoutStore.menuStyle,
  themeColor: '#5b8ff9',
  boxStyle: 'shadow',
  containerWidth: 'fluid',
  showTabs: false,
  accordion: false,
  showSidebarButton: true,
  showQuickEntry: true
})

// 主题色选项
const themeColors = [
  { value: '#5B8FF9', label: '蓝色' },
  { value: '#9F7AEA', label: '紫色' },
  { value: '#409EFF', label: '默认蓝' },
  { value: '#67C23A', label: '绿色' },
  { value: '#00C1DE', label: '青色' },
  { value: '#FF9800', label: '橙色' },
  { value: '#E91E63', label: '粉色' }
]

// 改变主题
const changeTheme = (theme) => {
  settings.value.theme = theme
  layoutStore.setThemeMode(theme)
  
  if (theme === 'dark') {
    ElMessage.success('已切换到深色模式')
  } else if (theme === 'light') {
    ElMessage.success('已切换到浅色模式')
  } else {
    ElMessage.success('已切换到系统主题')
  }
}

// 改变布局
const changeLayout = (layout) => {
  settings.value.layout = layout
  layoutStore.setLayoutMode(layout)
  
  const layoutNames = {
    vertical: '垂直布局',
    horizontal: '水平布局',
    mix: '混合布局',
    columns: '双列布局'
  }
  ElMessage.success(`已切换到${layoutNames[layout]}`)
}

// 改变菜单风格
const changeMenuStyle = (style) => {
  settings.value.menuStyle = style
  layoutStore.setMenuStyle(style)
}

// 改变主题色
const changeThemeColor = (color) => {
  settings.value.themeColor = color
  localStorage.setItem('themeColor', color)
  
  // 应用主题色到页面 - 生成完整的颜色系统
  applyThemeColor(color)
  
  // 显示成功消息
  ElMessage.success('主题色已更新')
}

// 改变盒子样式
const changeBoxStyle = (style) => {
  settings.value.boxStyle = style
  localStorage.setItem('boxStyle', style)
}

// 改变容器宽度
const changeContainerWidth = (width) => {
  settings.value.containerWidth = width
  localStorage.setItem('containerWidth', width)
}

// 监听配置变化，保存到本地存储
watch(() => settings.value, (newSettings) => {
  localStorage.setItem('settings', JSON.stringify(newSettings))
}, { deep: true })

// 初始化设置
const initSettings = () => {
  const savedSettings = localStorage.getItem('settings')
  if (savedSettings) {
    try {
      const parsed = JSON.parse(savedSettings)
      settings.value = { ...settings.value, ...parsed }
    } catch (e) {
      console.error('Failed to parse settings:', e)
    }
  }
  
  // 从 store 同步状态
  settings.value.theme = layoutStore.themeMode
  settings.value.layout = layoutStore.layoutMode
  settings.value.menuStyle = layoutStore.menuStyle
  
  // 应用保存的主题色
  const savedColor = localStorage.getItem('themeColor')
  if (savedColor) {
    settings.value.themeColor = savedColor
    applyThemeColor(savedColor)
  }
}

// 监听 layout store 变化，同步到设置
watch(() => layoutStore.themeMode, (newVal) => {
  settings.value.theme = newVal
})

watch(() => layoutStore.layoutMode, (newVal) => {
  settings.value.layout = newVal
})

// 组件挂载时初始化
onMounted(() => {
  initSettings()
})
</script>

<style scoped>
.settings-section {
  margin-bottom: 32px;
}

.section-title {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 20px;
  padding-left: 12px;
  border-left: 4px solid var(--el-color-primary);
}

html.dark .section-title {
  color: #e5eaf3;
}

/* 主题风格 */
.theme-options {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.theme-card {
  flex: 1;
  min-width: 95px;
  cursor: pointer;
  border: 2px solid rgba(228, 231, 237, 0.8);
  border-radius: 10px;
  padding: 12px;
  transition: all 0.3s;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(10px);
}

html.dark .theme-card {
  background: rgba(44, 44, 44, 0.6);
  border-color: rgba(58, 58, 58, 0.8);
}

.theme-card:hover {
  border-color: var(--el-color-primary);
  transform: translateY(-3px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.theme-card.active {
  border-color: var(--el-color-primary);
  box-shadow: 0 4px 20px var(--theme-color-alpha-40);
  background: var(--theme-color-alpha-10);
}

.theme-preview {
  width: 100%;
  height: 70px;
  border-radius: 8px;
  position: relative;
  overflow: hidden;
  margin-bottom: 10px;
}

.light-theme {
  background: #f5f5f5;
}

.light-theme .preview-header {
  height: 10px;
  background: #fff;
  border-bottom: 1px solid #e4e7ed;
}

.light-theme .preview-sidebar {
  position: absolute;
  left: 0;
  top: 10px;
  width: 20px;
  height: 50px;
  background: #fff;
  border-right: 1px solid #e4e7ed;
}

.light-theme .preview-content {
  position: absolute;
  left: 20px;
  top: 10px;
  right: 0;
  height: 50px;
  background: #f5f5f5;
}

.dark-theme {
  background: #1a1a1a;
}

.dark-theme .preview-header {
  height: 10px;
  background: #2c2c2c;
  border-bottom: 1px solid #3a3a3a;
}

.dark-theme .preview-sidebar {
  position: absolute;
  left: 0;
  top: 10px;
  width: 20px;
  height: 50px;
  background: #2c2c2c;
  border-right: 1px solid #3a3a3a;
}

.dark-theme .preview-content {
  position: absolute;
  left: 20px;
  top: 10px;
  right: 0;
  height: 50px;
  background: #1a1a1a;
}

.system-theme {
  background: linear-gradient(135deg, #f5f5f5 50%, #1a1a1a 50%);
}

.theme-name,
.layout-name,
.box-style-name,
.width-name {
  text-align: center;
  font-size: 12px;
  color: #606266;
}

html.dark .theme-name,
html.dark .layout-name,
html.dark .box-style-name,
html.dark .width-name {
  color: #a8abb2;
}

/* 菜单布局 */
.layout-options {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.layout-card {
  cursor: pointer;
  border: 2px solid rgba(228, 231, 237, 0.8);
  border-radius: 10px;
  padding: 12px;
  transition: all 0.3s;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(10px);
}

html.dark .layout-card {
  background: rgba(44, 44, 44, 0.6);
  border-color: rgba(58, 58, 58, 0.8);
}

.layout-card:hover {
  border-color: var(--el-color-primary);
  transform: translateY(-3px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.layout-card.active {
  border-color: var(--el-color-primary);
  box-shadow: 0 4px 20px var(--theme-color-alpha-40);
  background: var(--theme-color-alpha-10);
}

.layout-preview {
  width: 100%;
  height: 70px;
  border-radius: 8px;
  background: #f5f5f5;
  position: relative;
  overflow: hidden;
  margin-bottom: 10px;
}

html.dark .layout-preview {
  background: #1a1a1a;
}

.vertical-layout .preview-sidebar {
  position: absolute;
  left: 0;
  top: 0;
  width: 20px;
  height: 100%;
  background: #e4e7ed;
}

.vertical-layout .preview-main {
  position: absolute;
  left: 20px;
  top: 0;
  right: 0;
  height: 100%;
  background: #fff;
}

.horizontal-layout .preview-header {
  height: 15px;
  background: #e4e7ed;
}

.horizontal-layout .preview-content {
  position: absolute;
  left: 0;
  top: 15px;
  right: 0;
  bottom: 0;
  background: #fff;
}

.mix-layout .preview-header {
  height: 12px;
  background: #e4e7ed;
}

.mix-layout .preview-sidebar {
  position: absolute;
  left: 0;
  top: 12px;
  width: 18px;
  bottom: 0;
  background: #d3d6db;
}

.mix-layout .preview-content {
  position: absolute;
  left: 18px;
  top: 12px;
  right: 0;
  bottom: 0;
  background: #fff;
}

.columns-layout .preview-sidebar {
  position: absolute;
  left: 0;
  top: 0;
  width: 15px;
  height: 100%;
  background: #e4e7ed;
}

.columns-layout .preview-submenu {
  position: absolute;
  left: 15px;
  top: 0;
  width: 25px;
  height: 100%;
  background: #d3d6db;
}

.columns-layout .preview-content {
  position: absolute;
  left: 40px;
  top: 0;
  right: 0;
  height: 100%;
  background: #fff;
}

/* 菜单风格 */
.menu-style-options {
  display: flex;
  gap: 16px;
}

.menu-style-card {
  flex: 1;
  cursor: pointer;
  border: 2px solid rgba(228, 231, 237, 0.8);
  border-radius: 10px;
  padding: 14px 10px;
  transition: all 0.3s;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(10px);
}

html.dark .menu-style-card {
  background: rgba(44, 44, 44, 0.6);
  border-color: rgba(58, 58, 58, 0.8);
}

.menu-style-card:hover {
  border-color: var(--el-color-primary);
  transform: translateY(-3px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.menu-style-card.active {
  border-color: var(--el-color-primary);
  box-shadow: 0 4px 20px var(--theme-color-alpha-40);
  background: var(--theme-color-alpha-10);
}

.menu-style-preview {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px;
  background: #f5f5f5;
  border-radius: 6px;
}

html.dark .menu-style-preview {
  background: #1a1a1a;
}

.menu-style-preview .menu-item {
  height: 8px;
  background: #e4e7ed;
}

.default-style .menu-item {
  border-radius: 0;
}

.round-style .menu-item {
  border-radius: 4px;
}

.card-style .menu-item {
  border-radius: 6px;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

html.dark .card-style .menu-item {
  background: #2c2c2c;
}

/* 系统主题色 */
.color-options {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.color-item {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
  border: 3px solid transparent;
  position: relative;
}

.color-item::before {
  content: '';
  position: absolute;
  inset: -4px;
  border-radius: 10px;
  padding: 2px;
  background: transparent;
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  transition: all 0.3s;
  opacity: 0;
}

.color-item:hover {
  transform: scale(1.15) rotate(5deg);
}

.color-item:hover::before {
  background: currentColor;
  opacity: 0.5;
}

.color-item.active {
  border-color: #fff;
  box-shadow: 0 0 0 3px currentColor, 0 4px 12px currentColor;
  transform: scale(1.1);
}

html.dark .color-item.active {
  border-color: rgba(255, 255, 255, 0.3);
}

/* 盒子样式 */
.box-style-options {
  display: flex;
  gap: 16px;
}

.box-style-card {
  flex: 1;
  cursor: pointer;
  border: 2px solid rgba(228, 231, 237, 0.8);
  border-radius: 10px;
  padding: 20px;
  transition: all 0.3s;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(10px);
}

html.dark .box-style-card {
  background: rgba(44, 44, 44, 0.6);
  border-color: rgba(58, 58, 58, 0.8);
}

.box-style-card:hover {
  border-color: var(--el-color-primary);
  transform: translateY(-3px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.box-style-card.active {
  border-color: var(--el-color-primary);
  box-shadow: 0 4px 20px var(--theme-color-alpha-40);
  background: var(--theme-color-alpha-10);
}

.box-style-icon {
  width: 100%;
  display: flex;
  justify-content: center;
}

.box-border {
  width: 40px;
  height: 40px;
  border: 2px solid #409EFF;
  border-radius: 6px;
}

.box-shadow {
  width: 40px;
  height: 40px;
  background: #fff;
  border-radius: 6px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
}

html.dark .box-shadow {
  background: #2c2c2c;
}

/* 容器宽度 */
.width-options {
  display: flex;
  gap: 16px;
}

.width-card {
  flex: 1;
  cursor: pointer;
  border: 2px solid rgba(228, 231, 237, 0.8);
  border-radius: 10px;
  padding: 20px;
  transition: all 0.3s;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(10px);
}

html.dark .width-card {
  background: rgba(44, 44, 44, 0.6);
  border-color: rgba(58, 58, 58, 0.8);
}

.width-card:hover {
  border-color: var(--el-color-primary);
  transform: translateY(-3px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.width-card.active {
  border-color: var(--el-color-primary);
  box-shadow: 0 4px 20px var(--theme-color-alpha-40);
  background: var(--theme-color-alpha-10);
}

.width-icon {
  font-size: 24px;
  color: var(--el-color-primary);
}

/* 基础配置 */
.config-options {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.config-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(10px);
  border-radius: 10px;
  border: 1px solid rgba(228, 231, 237, 0.6);
  transition: all 0.3s;
}

html.dark .config-item {
  background: rgba(44, 44, 44, 0.6);
  border-color: rgba(58, 58, 58, 0.6);
}

.config-item:hover {
  background: rgba(255, 255, 255, 0.8);
  border-color: rgba(228, 231, 237, 0.9);
  transform: translateX(4px);
}

html.dark .config-item:hover {
  background: rgba(44, 44, 44, 0.8);
  border-color: rgba(58, 58, 58, 0.9);
}

.config-label {
  font-size: 14px;
  color: #606266;
  font-weight: 500;
}

html.dark .config-label {
  color: #a8abb2;
}

/* Drawer 样式优化 */
:deep(.el-drawer) {
  background: rgba(255, 255, 255, 0.85) !important;
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  box-shadow: -4px 0 24px rgba(0, 0, 0, 0.1);
}

html.dark :deep(.el-drawer) {
  background: rgba(20, 20, 20, 0.85) !important;
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  box-shadow: -4px 0 24px rgba(0, 0, 0, 0.4);
}

:deep(.el-drawer__header) {
  margin-bottom: 24px;
  padding: 24px 24px 16px;
  border-bottom: 1px solid rgba(228, 231, 237, 0.6);
}

html.dark :deep(.el-drawer__header) {
  border-bottom-color: rgba(58, 58, 58, 0.6);
}

:deep(.el-drawer__title) {
  font-size: 18px;
  font-weight: 600;
  color: #303133;
}

html.dark :deep(.el-drawer__title) {
  color: #e5eaf3;
}

:deep(.el-drawer__body) {
  padding: 24px;
}
</style>

