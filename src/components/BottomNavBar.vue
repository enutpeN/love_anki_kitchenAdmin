<template>
  <div class="bottom-nav-container">
    <!-- 流动渐变顶部线条 -->
    <div class="flowing-border" :class="genderClass"></div>
    
    <!-- 底部导航栏 -->
    <nav class="bottom-nav" :class="{ 'is-dark': isDark }">
      <!-- 左侧Tab -->
      <div 
        class="nav-item" 
        :class="{ 'is-active': activeTab === 'home' }"
        @click="handleTabClick('home')"
      >
        <div class="nav-content" :class="{ 'is-active': activeTab === 'home', [genderClass]: activeTab === 'home' }">
          <div class="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <polyline points="9,22 9,12 15,12 15,22"/>
            </svg>
          </div>
          <span class="nav-label">{{ tabs[0]?.label || 'Anki点餐' }}</span>
          <!-- 激活指示点 -->
          <div class="active-dot" :class="genderClass" v-if="activeTab === 'home'"></div>
        </div>
      </div>

      <!-- 中间发布按钮 - 爱心 -->
      <div class="nav-item center-item">
        <div 
          class="publish-btn"
          :class="[genderClass, { 'is-active': activeTab === 'publish' }]"
          @click="handlePublish"
        >
          <div class="heart-wrapper">
            <svg 
              class="heart-icon" 
              viewBox="0 0 24 24" 
              fill="currentColor"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
          </div>
          <!-- 外圈光环 -->
          <div class="outer-ring" :class="genderClass"></div>
        </div>
      </div>

      <!-- 右侧Tab -->
      <div 
        class="nav-item" 
        :class="{ 'is-active': activeTab === 'profile' }"
        @click="handleTabClick('profile')"
      >
        <div class="nav-content" :class="{ 'is-active': activeTab === 'profile', [genderClass]: activeTab === 'profile' }">
          <div class="nav-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </div>
          <span class="nav-label">{{ tabs[2]?.label || 'Anki小窝' }}</span>
          <!-- 激活指示点 -->
          <div class="active-dot" :class="genderClass" v-if="activeTab === 'profile'"></div>
        </div>
      </div>
    </nav>

    <!-- 安全区域占位 -->
    <div class="safe-area-placeholder"></div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useUserStore } from '@/stores/user'

const props = defineProps({
  // 当前激活的tab
  modelValue: {
    type: String,
    default: 'home'
  },
  // tab配置
  tabs: {
    type: Array,
    default: () => [
      { key: 'home', label: 'Anki点餐' },
      { key: 'publish', label: '发布' },
      { key: 'profile', label: 'Anki小窝' }
    ]
  },
  // 强制指定性别 (可选，不传则从用户信息获取)
  gender: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue', 'publish', 'tab-change'])

const userStore = useUserStore()

// 当前激活的tab
const activeTab = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

// 判断是否暗黑模式
const isDark = computed(() => {
  return document.documentElement.classList.contains('dark')
})

// 获取用户性别
const userGender = computed(() => {
  if (props.gender) return props.gender
  return userStore.userInfo?.gender || 'female' // 默认女性
})

// 性别对应的样式类
const genderClass = computed(() => {
  return userGender.value === 'male' ? 'gender-male' : 'gender-female'
})

// 处理tab点击
const handleTabClick = (tabKey) => {
  activeTab.value = tabKey
  emit('tab-change', tabKey)
}

// 处理发布按钮点击
const handlePublish = () => {
  activeTab.value = 'publish'
  emit('publish')
  emit('tab-change', 'publish')
}
</script>

<style scoped>
.bottom-nav-container {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1000;
}

/* 流动渐变顶部线条 */
.flowing-border {
  height: 3px;
  background-size: 200% 100%;
  animation: flowingGradient 3s linear infinite;
  border-radius: 2px 2px 0 0;
}

.flowing-border.gender-female {
  background: linear-gradient(
    90deg, 
    #ff6b9d, 
    #ff8a80, 
    #ffb6c1, 
    #ff69b4, 
    #ff6b9d, 
    #ff8a80, 
    #ffb6c1, 
    #ff69b4, 
    #ff6b9d
  );
  background-size: 200% 100%;
}

.flowing-border.gender-male {
  background: linear-gradient(
    90deg, 
    #4facfe, 
    #00f2fe, 
    #87ceeb, 
    #00bfff, 
    #4facfe, 
    #00f2fe, 
    #87ceeb, 
    #00bfff, 
    #4facfe
  );
  background-size: 200% 100%;
}

@keyframes flowingGradient {
  0% {
    background-position: 0% 50%;
  }
  100% {
    background-position: 200% 50%;
  }
}

.bottom-nav {
  display: flex;
  align-items: center;
  justify-content: space-around;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  padding: 10px 20px 14px;
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.06);
}

.bottom-nav.is-dark {
  background: rgba(25, 25, 25, 0.98);
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.3);
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex: 1;
  position: relative;
}

.nav-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px 24px;
  border-radius: 20px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
}

/* 激活状态背景 */
.nav-content.is-active.gender-female {
  background: linear-gradient(135deg, rgba(255, 107, 157, 0.15) 0%, rgba(255, 182, 193, 0.1) 100%);
}

.nav-content.is-active.gender-male {
  background: linear-gradient(135deg, rgba(79, 172, 254, 0.15) 0%, rgba(135, 206, 235, 0.1) 100%);
}

.nav-item:not(.center-item):hover .nav-content {
  background: rgba(0, 0, 0, 0.04);
}

.is-dark .nav-item:not(.center-item):hover .nav-content {
  background: rgba(255, 255, 255, 0.08);
}

.nav-item:not(.center-item):active .nav-content {
  transform: scale(0.96);
}

.nav-icon {
  width: 22px;
  height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
  transition: all 0.3s ease;
  margin-bottom: 4px;
}

.nav-icon svg {
  width: 100%;
  height: 100%;
}

.nav-content.is-active.gender-female .nav-icon {
  color: #ff6b9d;
}

.nav-content.is-active.gender-male .nav-icon {
  color: #4facfe;
}

.is-dark .nav-icon {
  color: #6b7280;
}

.is-dark .nav-content.is-active.gender-female .nav-icon {
  color: #ff6b9d;
}

.is-dark .nav-content.is-active.gender-male .nav-icon {
  color: #4facfe;
}

.nav-label {
  font-size: 12px;
  font-weight: 600;
  color: #999;
  transition: all 0.3s ease;
  font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Hiragino Sans GB', sans-serif;
  white-space: nowrap;
}

.nav-content.is-active.gender-female .nav-label {
  color: #ff6b9d;
}

.nav-content.is-active.gender-male .nav-label {
  color: #4facfe;
}

.is-dark .nav-label {
  color: #6b7280;
}

.is-dark .nav-content.is-active.gender-female .nav-label {
  color: #ff6b9d;
}

.is-dark .nav-content.is-active.gender-male .nav-label {
  color: #4facfe;
}

/* 激活指示点 */
.active-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  margin-top: 4px;
  animation: dotPulse 1.5s ease-in-out infinite;
}

.active-dot.gender-female {
  background: #ff6b9d;
  box-shadow: 0 0 8px rgba(255, 107, 157, 0.6);
}

.active-dot.gender-male {
  background: #4facfe;
  box-shadow: 0 0 8px rgba(79, 172, 254, 0.6);
}

@keyframes dotPulse {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.7;
    transform: scale(1.2);
  }
}

/* 中间发布按钮样式 */
.center-item {
  position: relative;
  flex: 0.8;
}

.publish-btn {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  position: relative;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  margin-top: -28px;
  z-index: 10;
}

/* 女性 - 粉色爱心 */
.publish-btn.gender-female {
  background: linear-gradient(135deg, #ff6b9d 0%, #ff8a80 50%, #ffb6c1 100%);
  color: white;
  box-shadow: 
    0 4px 15px rgba(255, 107, 157, 0.4),
    0 0 0 4px rgba(255, 255, 255, 0.9),
    0 0 0 6px rgba(255, 107, 157, 0.2);
}

.publish-btn.gender-female:hover {
  box-shadow: 
    0 6px 25px rgba(255, 107, 157, 0.5),
    0 0 0 4px rgba(255, 255, 255, 0.9),
    0 0 0 8px rgba(255, 107, 157, 0.3);
  transform: scale(1.08);
}

/* 男性 - 蓝色爱心 */
.publish-btn.gender-male {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 50%, #87ceeb 100%);
  color: white;
  box-shadow: 
    0 4px 15px rgba(79, 172, 254, 0.4),
    0 0 0 4px rgba(255, 255, 255, 0.9),
    0 0 0 6px rgba(79, 172, 254, 0.2);
}

.publish-btn.gender-male:hover {
  box-shadow: 
    0 6px 25px rgba(79, 172, 254, 0.5),
    0 0 0 4px rgba(255, 255, 255, 0.9),
    0 0 0 8px rgba(79, 172, 254, 0.3);
  transform: scale(1.08);
}

.publish-btn:active {
  transform: scale(0.95);
}

.heart-wrapper {
  position: relative;
  z-index: 2;
}

.heart-icon {
  width: 28px;
  height: 28px;
  animation: heartbeat 1.2s ease-in-out infinite;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.15));
}

/* 爱心跳动动画 - 更自然的心跳效果 */
@keyframes heartbeat {
  0% {
    transform: scale(1);
  }
  15% {
    transform: scale(1.25);
  }
  30% {
    transform: scale(1);
  }
  45% {
    transform: scale(1.15);
  }
  60% {
    transform: scale(1);
  }
  100% {
    transform: scale(1);
  }
}

/* 外圈光环 */
.outer-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 58px;
  height: 58px;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
  animation: ringPulse 2.5s ease-out infinite;
}

.outer-ring.gender-female {
  border: 2px solid rgba(255, 107, 157, 0.5);
}

.outer-ring.gender-male {
  border: 2px solid rgba(79, 172, 254, 0.5);
}

@keyframes ringPulse {
  0% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 0.8;
  }
  50% {
    opacity: 0.4;
  }
  100% {
    transform: translate(-50%, -50%) scale(1.6);
    opacity: 0;
  }
}

/* 安全区域占位 */
.safe-area-placeholder {
  height: env(safe-area-inset-bottom, 0);
  background: rgba(255, 255, 255, 0.98);
}

.is-dark + .safe-area-placeholder {
  background: rgba(25, 25, 25, 0.98);
}

/* 响应式调整 */
@media (max-width: 375px) {
  .nav-content {
    padding: 6px 16px;
  }
  
  .nav-label {
    font-size: 11px;
  }
  
  .publish-btn {
    width: 52px;
    height: 52px;
  }
  
  .heart-icon {
    width: 24px;
    height: 24px;
  }
  
  .outer-ring {
    width: 52px;
    height: 52px;
  }
}

/* 平板及以上隐藏底部导航 */
@media (min-width: 769px) {
  .bottom-nav-container {
    display: none;
  }
}
</style>
