<template>
    <el-container class="main-layout" :class="`layout-${layoutStore.layoutMode}`">
    <!-- 移动端遮罩层 -->
    <div 
      v-if="isMobile && !isCollapse" 
      class="mobile-overlay"
      @click="toggleCollapse"
    ></div>
    
    <!-- 侧边栏 - 垂直布局 -->
    <el-aside
      v-if="layoutStore.layoutMode === 'vertical'"
      :width="isCollapse ? '0px' : (isMobile ? '240px' : '220px')" 
      :class="['sidebar', { 'mobile-sidebar': isMobile, 'sidebar-open': !isCollapse }]"
    >
      <div class="logo">
        <el-icon v-if="!isCollapse" :size="28" color="var(--el-color-primary)" class="logo-icon">
          <DataLine />
        </el-icon>
        <span v-if="!isCollapse" class="logo-text">Art Design Pro</span>
      </div>
      
      <el-menu
        :default-active="activeMenu"
        :collapse="false"
        :collapse-transition="false"
        :background-color="menuBgColor"
        :text-color="menuTextColor"
        active-text-color="var(--el-color-primary)"
        router
    
      >
        <el-menu-item index="/system/dashboard">
          <el-icon><DataLine /></el-icon>
          <template #title>{{ t('menu.dashboard') }}</template>
        </el-menu-item>
        
        <el-menu-item index="/system/dishes">
          <el-icon><Dish /></el-icon>
          <template #title>{{ t('menu.dishes') }}</template>
        </el-menu-item>
        
        <el-sub-menu index="article">
          <template #title>
            <el-icon><Document /></el-icon>
            <span>{{ t('menu.articleManage') }}</span>
          </template>
          <el-menu-item index="/system/miniprograms">
            <el-icon><Promotion /></el-icon>
            <template #title>{{ t('menu.miniprogramList') }}</template>
          </el-menu-item>
          <el-menu-item index="/system/article">
            <el-icon><Notebook /></el-icon>
            <template #title>{{ t('menu.articleList') }}</template>
          </el-menu-item>
          <el-menu-item index="/system/article/publish">
            <el-icon><EditPen /></el-icon>
            <template #title>{{ t('menu.articlePublish') }}</template>
          </el-menu-item>
        </el-sub-menu>
      </el-menu>
    </el-aside>
    
    <!-- 侧边栏 - 混合布局（仅显示子菜单） -->
    <el-aside
      v-if="layoutStore.layoutMode === 'mix'"
      :width="'200px'"
      class="sidebar sidebar-mix"
    >
      <div class="logo">
        <el-icon :size="28" color="var(--el-color-primary)" class="logo-icon">
          <DataLine />
        </el-icon>
        <span class="logo-text">Art Design Pro</span>
      </div>
      <div class="mix-menu-subtitle">{{ currentMenuTitle }}</div>
      <!-- 这里将来显示当前菜单的子菜单列表 -->
    </el-aside>
    
    <!-- 双列侧边栏 -->
    <template v-if="layoutStore.layoutMode === 'columns'">
      <!-- 图标栏 -->
      <el-aside width="70px" class="sidebar sidebar-icons">
        <div class="logo-icon-only">
          <el-icon :size="32" color="var(--el-color-primary)">
            <DataLine />
          </el-icon>
        </div>
        <el-menu
          :default-active="activeMenu"
          :background-color="menuBgColor"
          :text-color="menuTextColor"
          active-text-color="var(--el-color-primary)"
          router
    
        >
          <el-menu-item index="/system/dashboard">
            <el-icon :size="24"><DataLine /></el-icon>
          </el-menu-item>
          
          <el-menu-item index="/system/dishes">
            <el-icon :size="24"><Dish /></el-icon>
          </el-menu-item>
          
          <el-menu-item index="/system/article">
            <el-icon :size="24"><Document /></el-icon>
          </el-menu-item>
        </el-menu>
      </el-aside>
      
      <!-- 子菜单栏 -->
      <el-aside width="200px" class="sidebar sidebar-submenu">
        <div class="logo">
          <el-icon :size="28" color="var(--el-color-primary)" class="logo-icon">
            <DataLine />
          </el-icon>
          <span class="logo-text">Art Design Pro</span>
        </div>
        <div class="submenu-divider"></div>
        <div class="submenu-section-title">{{ currentMenuTitle }}</div>
        <!-- 这里将来显示当前菜单的子菜单列表 -->
      </el-aside>
    </template>
    
    <!-- 主内容区 -->
    <el-container>
      <!-- 顶栏 -->
      <el-header class="header" :class="{ 'has-menu': layoutStore.layoutMode === 'horizontal' || layoutStore.layoutMode === 'mix' }">
        <div class="header-left">
          <!-- 垂直布局显示折叠按钮和面包屑 -->
          <template v-if="layoutStore.layoutMode === 'vertical'">
            <el-icon class="collapse-icon" :size="20" @click="toggleCollapse">
              <Fold v-if="!isCollapse" />
              <Expand v-else />
            </el-icon>
            <div class="custom-breadcrumb">
              <router-link to="/system/dashboard" class="breadcrumb-link">{{ t('menu.home') }}</router-link>
              <template v-if="currentRoute.path !== '/system/dashboard'">
                <span class="breadcrumb-separator">/</span>
                <span class="breadcrumb-current">{{ getBreadcrumbTitle() }}</span>
              </template>
            </div>
            <!-- 刷新按钮 -->
            <el-tooltip :content="t('common.refresh')" placement="bottom">
              <el-icon class="refresh-icon" :size="20" @click="refreshContent" :class="{ 'refreshing': isRefreshing }">
                <Refresh />
              </el-icon>
            </el-tooltip>
          </template>
          
          <!-- 双列布局显示面包屑标签 -->
          <template v-if="layoutStore.layoutMode === 'columns'">
            <div class="breadcrumb-tabs">
              <div 
                v-for="tab in visitedTabs" 
                :key="tab.path"
                class="breadcrumb-tab"
                :class="{ 'is-active': tab.path === activeMenu }"
                @click="handleTabClick(tab)"
              >
                <el-icon class="tab-icon"><component :is="tab.icon" /></el-icon>
                <span class="tab-title">{{ tab.title }}</span>
                <el-icon 
                  v-if="visitedTabs.length > 1"
                  class="tab-close" 
                  :size="14"
                  @click.stop="handleTabClose(tab)"
                >
                  <Close />
                </el-icon>
              </div>
            </div>
          </template>
          
          <!-- 水平/混合布局显示顶部菜单 -->
          <template v-if="layoutStore.layoutMode === 'horizontal' || layoutStore.layoutMode === 'mix'">
            <div class="logo-horizontal">
              <el-icon :size="28" color="var(--el-color-primary)">
                <DataLine />
              </el-icon>
              <span class="logo-text">Art Design Pro</span>
            </div>
            <el-menu
              :default-active="activeMenu"
              mode="horizontal"
              :background-color="menuBgColor"
              :text-color="menuTextColor"
              active-text-color="var(--el-color-primary)"
              router
          
              class="horizontal-menu"
            >
              <el-menu-item index="/system/dashboard">
                <el-icon><DataLine /></el-icon>
                <template #title>{{ t('menu.dashboard') }}</template>
              </el-menu-item>
              
              <el-menu-item index="/system/dishes">
                <el-icon><Dish /></el-icon>
                <template #title>{{ t('menu.dishes') }}</template>
              </el-menu-item>
              
              <el-sub-menu index="article">
                <template #title>
                  <el-icon><Document /></el-icon>
                  <span>{{ t('menu.articleManage') }}</span>
                </template>
                <el-menu-item index="/system/miniprograms">
                  <el-icon><Promotion /></el-icon>
                  <template #title>{{ t('menu.miniprogramList') }}</template>
                </el-menu-item>
                <el-menu-item index="/system/article">
                  <el-icon><Notebook /></el-icon>
                  <template #title>{{ t('menu.articleList') }}</template>
                </el-menu-item>
                <el-menu-item index="/system/article/publish">
                  <el-icon><EditPen /></el-icon>
                  <template #title>{{ t('menu.articlePublish') }}</template>
                </el-menu-item>
              </el-sub-menu>
            </el-menu>
          </template>
        </div>
        
        <div class="header-right">
          <!-- 搜索 -->
          <el-tooltip :content="t('common.search')" placement="bottom">
            <el-icon class="header-icon" :size="32" @click="handleSearch">
              <Search />
            </el-icon>
          </el-tooltip>
          
          <!-- 全屏 -->
          <el-tooltip :content="isFullscreen ? t('common.exitFullscreen') : t('common.fullscreen')" placement="bottom">
            <el-icon class="header-icon" :size="32" @click="toggleFullscreen">
              <FullScreen />
            </el-icon>
          </el-tooltip>
          
          <!-- 通知 - 暂时隐藏 -->
          <!-- <el-badge :value="3" :max="99" class="header-badge">
            <el-tooltip :content="t('common.notification')" placement="bottom">
              <el-icon class="header-icon" :size="32" @click="handleNotification">
                <Bell />
              </el-icon>
            </el-tooltip>
          </el-badge> -->
          
          <!-- 消息 - 暂时隐藏 -->
          <!-- <el-badge :value="5" :max="99" class="header-badge">
            <el-tooltip :content="t('common.message')" placement="bottom">
              <el-icon class="header-icon" :size="32" @click="handleMessage">
                <ChatDotRound />
              </el-icon>
            </el-tooltip>
          </el-badge> -->
          
          <!-- 语言切换 -->
          <el-dropdown @command="handleLanguage" trigger="hover" placement="bottom">
            <div class="language-selector">
              <el-icon class="header-icon" :size="32">
                <Platform />
              </el-icon>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="zh" :disabled="locale === 'zh'">
                  <span style="display: flex; align-items: center; gap: 8px;">
                    <span>🇨🇳</span>
                    <span>简体中文</span>
                    <el-icon v-if="locale === 'zh'" style="margin-left: 8px; color: #5b8ff9;"><Check /></el-icon>
                  </span>
                </el-dropdown-item>
                <el-dropdown-item command="en" :disabled="locale === 'en'">
                  <span style="display: flex; align-items: center; gap: 8px;">
                    <span>🇺🇸</span>
                    <span>English</span>
                    <el-icon v-if="locale === 'en'" style="margin-left: 8px; color: #5b8ff9;"><Check /></el-icon>
                  </span>
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
          
          <!-- 设置 -->
          <el-tooltip :content="t('common.settings')" placement="bottom">
            <el-icon class="header-icon" :size="32" @click="handleSettings">
              <Setting />
            </el-icon>
          </el-tooltip>
          
          <!-- 夜间模式 -->
          <el-tooltip :content="isDark ? t('common.lightMode') : t('common.darkMode')" placement="bottom">
            <el-icon class="header-icon" :size="32" @click="toggleDarkMode">
              <component :is="isDark ? 'Sunny' : 'Moon'" />
            </el-icon>
          </el-tooltip>
          
          <!-- 用户信息 -->
          <el-dropdown @command="handleCommand">
            <div class="user-info">
              <el-avatar :size="36" :style="{ backgroundColor: '#5b8ff9' }">
                {{ userStore.userInfo.name?.charAt(0) || 'A' }}
              </el-avatar>
              <span class="username">{{ userStore.userInfo.name || '管理员' }}</span>
              <el-icon><ArrowDown /></el-icon>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="logout">
                  <el-icon><SwitchButton /></el-icon>
                  {{ t('common.logout') }}
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>
      
      <!-- 搜索对话框 -->
      <el-dialog
        v-model="searchDialogVisible"
        :title="t('common.searchPage')"
        width="500px"
        :close-on-click-modal="false"
      >
        <el-input
          v-model="searchKeyword"
          :placeholder="t('common.searchPlaceholder')"
          size="large"
          clearable
          @keyup.enter="doSearch"
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
        <template #footer>
          <span class="dialog-footer">
            <el-button @click="searchDialogVisible = false">{{ t('common.cancel') }}</el-button>
            <el-button type="primary" @click="doSearch">{{ t('common.search') }}</el-button>
          </span>
        </template>
      </el-dialog>
      
      <!-- 内容区域 -->
      <el-main class="main-content">
        <router-view v-slot="{ Component, route: viewRoute }">
          <transition name="fade-transform" mode="out-in">
            <component :is="Component" v-if="Component" :key="viewRoute.path" />
          </transition>
        </router-view>
      </el-main>
    </el-container>
    
    <!-- 设置抽屉 -->
    <SettingsDrawer v-model="settingsDrawerVisible" />
  </el-container>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ElMessageBox, ElMessage } from 'element-plus'
import {
  DataLine,
  Dish,
  Fold,
  Expand,
  ArrowDown,
  SwitchButton,
  Search,
  FullScreen,
  Bell,
  ChatDotRound,
  Platform,
  Check,
  Setting,
  Sunny,
  Moon,
  Refresh,
  Close,
  Document,
  Notebook,
  EditPen,
  Promotion
} from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import { useLayoutStore } from '@/stores/layout'
import { useResponsive } from '@/composables/useResponsive'
import SettingsDrawer from '@/components/SettingsDrawer.vue'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const layoutStore = useLayoutStore()
import DynamicBackground from '@/components/DynamicBackground.vue'

const { t, locale } = useI18n()

// 响应式工具
const { isMobile, isTablet, isDesktop } = useResponsive()
// 侧边栏折叠状态
const isCollapse = ref(true) // 移动端默认折叠
// 全屏状态
const isFullscreen = ref(false)
// 夜间模式状态 - 从 layoutStore 同步
const isDark = computed(() => layoutStore.themeMode === 'dark' || (layoutStore.themeMode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches))
// 主题切换动画状态
const themeTransitioning = ref(false)
// 刷新状态
const isRefreshing = ref(false)
// 搜索对话框
const searchDialogVisible = ref(false)
const searchKeyword = ref('')
// 设置抽屉
const settingsDrawerVisible = ref(false)
// 访问过的标签页
const visitedTabs = ref([
  {
    path: '/system/dashboard',
    title: t('menu.dashboard'),
    icon: 'DataLine'
  }
])

const activeMenu = computed(() => route.path)
const currentRoute = computed(() => route)

// 当前菜单标题
const currentMenuTitle = computed(() => {
  const titleMap = {
    '/system/dashboard': t('menu.dashboard'),
    '/system/dishes': t('menu.dishes'),
    '/system/article': t('menu.articleList'),
    '/system/article/publish': t('menu.articlePublish')
  }
  // 处理动态路由
  if (route.path.startsWith('/system/article/edit/')) {
    return t('menu.articleEdit') || '编辑文章'
  }
  if (route.path.match(/^\/system\/article\/[^/]+$/)) {
    return t('menu.articleDetail') || '文章详情'
  }
  return titleMap[route.path] || t('menu.dashboard')
})

// 当前菜单图标
const currentMenuIcon = computed(() => {
  const iconMap = {
    '/system/dashboard': 'DataLine',
    '/system/dishes': 'Dish',
    '/system/article': 'Notebook',
    '/system/article/publish': 'EditPen'
  }
  // 处理动态路由
  if (route.path.startsWith('/system/article/')) {
    return 'Document'
  }
  return iconMap[route.path] || 'DataLine'
})

// 菜单颜色配置（暗黑模式自适应）
const menuBgColor = computed(() => isDark.value ? 'transparent' : '#ffffff')
const menuTextColor = computed(() => isDark.value ? '#e5eaf3' : '#303133')

// 监听设备类型变化，自动调整侧边栏状态
watch(isMobile, (newVal) => {
  if (newVal) {
    // 切换到移动端时，自动折叠侧边栏
    isCollapse.value = true
  } else {
    // 切换到桌面端时，自动展开侧边栏
    isCollapse.value = false
  }
}, { immediate: true })

const toggleCollapse = () => {
  isCollapse.value = !isCollapse.value
}

const getBreadcrumbTitle = () => {
  const titleMap = {
    '/system/dishes': t('menu.dishes'),
    '/system/dashboard': t('menu.dashboard'),
    '/system/article': t('menu.articleList'),
    '/system/article/publish': t('menu.articlePublish')
  }
  // 处理动态路由
  if (route.path.startsWith('/system/article/edit/')) {
    return t('menu.articleEdit') || '编辑文章'
  }
  if (route.path.match(/^\/system\/article\/[^/]+$/) && route.path !== '/system/article/publish') {
    return t('menu.articleDetail') || '文章详情'
  }
  return titleMap[route.path] || route.meta?.title || ''
}

// 刷新内容区域
const refreshContent = () => {
  if (isRefreshing.value) return
  
  isRefreshing.value = true
  
  // 强制重新渲染当前路由组件
  const currentPath = route.path
  router.push('/system/refresh-placeholder').then(() => {
    router.replace(currentPath)
  })
  
  // 动画结束后恢复状态
  setTimeout(() => {
    isRefreshing.value = false
    ElMessage.success(t('message.refreshSuccess'))
  }, 1000)
}

const handleMenuSelect = (index) => {
  // console.log('菜单点击:', {
  //   index,
  //   currentPath: route.path,
  //   isSamePath: index === route.path
  // })
  
  // // 移动端点击菜单后自动关闭侧边栏
  // if (isMobile.value) {
  //   isCollapse.value = true
  // }
  
  // // 确保路由跳转
  // if (route.path !== index) {
  //   console.log('执行路由跳转到:', index)
    
  //   // 使用 try-catch 捕获错误
  //   try {
  //     // 使用 router.push 并等待结果
  //     router.push(index).then(() => {
  //       console.log('路由跳转成功')
  //     }).catch(err => {
  //       console.error('路由跳转失败:', err)
        
  //       // 如果是重复导航错误，忽略它
  //       if (err.name === 'NavigationDuplicated') {
  //         console.log('重复导航，已忽略')
  //       } else {
  //         // 显示错误提示
  //         ElMessage.error('导航失败: ' + err.message)
  //       }
  //     })
  //   } catch (error) {
  //     console.error('handleMenuSelect 错误:', error)
  //     ElMessage.error('菜单点击出错: ' + error.message)
  //   }
  // } else {
  //   console.log('已在当前页面，无需跳转')
  // }
}

// 搜索
const handleSearch = () => {
  searchDialogVisible.value = true
}

// 执行搜索
const doSearch = () => {
  if (searchKeyword.value.trim()) {
    ElMessage.success(`${t('message.searchSuccess')}: ${searchKeyword.value}`)
    searchDialogVisible.value = false
    searchKeyword.value = ''
  } else {
    ElMessage.warning(t('message.searchWarning'))
  }
}

// 全屏切换
const toggleFullscreen = () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen()
    isFullscreen.value = true
    ElMessage.success(t('message.fullscreenEnter'))
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen()
      isFullscreen.value = false
      ElMessage.success(t('message.fullscreenExit'))
    }
  }
}

// 通知
const handleNotification = () => {
  ElMessage.info(t('message.notificationDev'))
}

// 消息
const handleMessage = () => {
  ElMessage.info(t('message.messageDev'))
}

// 语言切换
const handleLanguage = (lang) => {
  locale.value = lang
  localStorage.setItem('language', lang)
  const langText = lang === 'zh' ? t('message.chinese') : t('message.english')
  ElMessage.success(`${t('message.languageSwitch')}${langText}`)
}

// 设置
const handleSettings = () => {
  settingsDrawerVisible.value = true
}

// 夜间模式切换 - 使用现代化方案
const toggleDarkMode = async () => {
  const currentMode = layoutStore.themeMode
  const targetMode = currentMode === 'dark' ? 'light' : 'dark'
  const targetIsDark = targetMode === 'dark'
  
  // 检查浏览器是否支持 View Transition API
  if (!document.startViewTransition) {
    // 降级方案：直接切换
    layoutStore.setThemeMode(targetMode)
    const modeText = targetIsDark ? t('message.dark') : t('message.light')
    ElMessage.success(`${t('message.darkModeSwitch')}${modeText}${t('message.mode')}`)
    return
  }
  
  // 设置过渡方向数据属性
  document.documentElement.setAttribute('data-theme-transition', targetIsDark ? 'to-dark' : 'to-light')
  
  // 使用 View Transition API
  const transition = document.startViewTransition(() => {
    layoutStore.setThemeMode(targetMode)
  })
  
  // 等待过渡完成
  try {
    await transition.finished
    const modeText = targetIsDark ? t('message.dark') : t('message.light')
    ElMessage.success(`${t('message.darkModeSwitch')}${modeText}${t('message.mode')}`)
  } finally {
    document.documentElement.removeAttribute('data-theme-transition')
  }
}

const handleCommand = (command) => {
  if (command === 'logout') {
    ElMessageBox.confirm(t('common.logoutConfirm'), t('common.tip'), {
      confirmButtonText: t('common.confirm'),
      cancelButtonText: t('common.cancel'),
      type: 'warning'
    }).then(() => {
      userStore.logout()
      router.push('/login')
      ElMessage.success(t('message.logoutSuccess'))
    }).catch(() => {})
  }
}

// 添加标签到访问列表
const addTab = (routePath) => {
  const tabMap = {
    '/system/dashboard': { path: '/system/dashboard', title: t('menu.dashboard'), icon: 'DataLine' },
    '/system/dishes': { path: '/system/dishes', title: t('menu.dishes'), icon: 'Dish' }
  }
  
  const tab = tabMap[routePath]
  if (!tab) return
  
  const exists = visitedTabs.value.find(t => t.path === routePath)
  if (!exists) {
    visitedTabs.value.push(tab)
  }
}

// 点击标签
const handleTabClick = (tab) => {
  router.push(tab.path)
}

// 关闭标签
const handleTabClose = (tab) => {
  const index = visitedTabs.value.findIndex(t => t.path === tab.path)
  if (index === -1) return
  
  // 如果关闭的是当前标签，需要跳转到其他标签
  if (tab.path === route.path) {
    // 跳转到前一个或后一个标签
    const nextTab = visitedTabs.value[index + 1] || visitedTabs.value[index - 1]
    if (nextTab) {
      router.push(nextTab.path)
    }
  }
  
  // 删除标签
  visitedTabs.value.splice(index, 1)
}

// 监听路由变化，自动添加标签
watch(() => route.path, (newPath) => {
  if (layoutStore.layoutMode === 'columns') {
    addTab(newPath)
  }
}, { immediate: true })

// 初始化主题
onMounted(() => {
  // 从 layoutStore 初始化主题
  layoutStore.setThemeMode(layoutStore.themeMode)
})
</script>

<style>
/* 全局样式 - 确保菜单可点击 */
.el-menu-item,
.el-menu-item * {
  cursor: pointer !important;
}

/* 确保侧边栏在最上层 */
.el-aside {
  z-index: 1000 !important;
  position: relative !important;
}

/* 确保菜单可点击 */
.el-menu {
  position: relative !important;
  z-index: 1001 !important;
}

/* 暗黑模式 - 侧边栏背景 */
html.dark .sidebar {
  background-color: #141414 !important;
  border-right: 1px solid rgba(255, 255, 255, 0.1) !important;
}

/* 暗黑模式 - Logo区域 */
html.dark .logo {
  background-color: #141414 !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
}

/* 暗黑模式 - Logo文字 */
html.dark .logo-text {
  color: #e5eaf3 !important;
}

/* 暗黑模式 - 菜单背景 */
html.dark .el-menu {
  background-color: #141414 !important;
}

/* 暗黑模式 - 菜单项 */
html.dark .el-menu-item {
  color: #e5eaf3 !important;
}

html.dark .el-menu-item .el-icon {
  color: #e5eaf3 !important;
}

/* 暗黑模式 - 菜单项悬停 */
html.dark .el-menu-item:hover {
  background-color: var(--theme-color-alpha-15) !important;
  color: #ffffff !important;
}

html.dark .el-menu-item:hover .el-icon {
  color: var(--el-color-primary) !important;
}

/* 暗黑模式 - 菜单项激活 */
html.dark .el-menu-item.is-active {
  background-color: var(--theme-color-alpha-20) !important;
  color: #ffffff !important;
}

html.dark .el-menu-item.is-active .el-icon {
  color: var(--el-color-primary) !important;
}
</style>

<style scoped>
.main-layout {
  width: 100%;
  height: 100vh;
  max-width: 100vw;
  overflow-x: hidden;
}

.sidebar {
  background-color: #ffffff;
  border-right: 1px solid #f0f0f0;
  transition: width 0.3s, transform 0.3s, background-color 0.3s;
  overflow-x: hidden;
  z-index: 1000;
  position: relative;
}

/* 暗黑模式样式已移至全局样式区域 */

/* 移动端侧边栏 */
.mobile-sidebar {
  position: fixed !important;
  left: 0;
  top: 0;
  bottom: 0;
  width: 240px !important;
  transform: translateX(-100%);
  z-index: 2000 !important;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.15);
}

.mobile-sidebar.sidebar-open {
  transform: translateX(0);
}

/* 移动端遮罩层 */
.mobile-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1999;
  animation: fadeIn 0.3s;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.logo {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 0 20px;
  background-color: #ffffff;
  border-bottom: 1px solid #f0f0f0;
  transition: background-color 0.3s;
}

/* Logo暗黑样式已移至全局样式区域 */

.logo-text {
  font-size: 18px;
  font-weight: 600;
  color: #303133;
  white-space: nowrap;
  transition: color 0.3s;
}

/* Logo文字暗黑样式已移至全局样式区域 */

.el-menu {
  border-right: none;
  width: 100%;
}

:deep(.el-menu) {
  background-color: #ffffff;
  transition: background-color 0.3s;
}

/* 菜单暗黑样式已移至全局样式区域 */

/* 菜单项鼠标手势 */
:deep(.el-menu-item) {
  cursor: pointer !important;
  transition: all 0.3s;
}

:deep(.el-menu-item *) {
  cursor: pointer !important;
}

:deep(.el-menu-item .el-icon) {
  cursor: pointer !important;
}

:deep(.el-menu-item span) {
  cursor: pointer !important;
}

:deep(.el-menu-item:hover) {
  background-color: var(--theme-color-alpha-10) !important;
  color: var(--el-color-primary) !important;
}

:deep(.el-menu-item:hover .el-icon) {
  color: var(--el-color-primary) !important;
}

:deep(.el-menu-item.is-active) {
  background-color: var(--theme-color-alpha-15) !important;
  color: var(--el-color-primary) !important;
  font-weight: 600;
}

:deep(.el-menu-item.is-active .el-icon) {
  color: var(--el-color-primary) !important;
}

/* 确保菜单项可点击 */
:deep(.el-menu-item) {
  pointer-events: auto !important;
  user-select: none;
}

/* 移除可能阻止点击的样式 */
:deep(.el-menu-item::before),
:deep(.el-menu-item::after) {
  pointer-events: none;
}

/* 菜单项链接样式 */
:deep(.el-menu-item a) {
  text-decoration: none;
  color: inherit;
  display: block;
  width: 100%;
  height: 100%;
}

.header {
  background: #fff;
  border-bottom: 1px solid #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  z-index: 999;
  position: relative;
  transition: background 0.3s, border-color 0.3s;
}

html.dark .header {
  background: #141414;
  border-bottom: 1px solid var(--el-border-color);
}

/* 移动端顶栏调整 */
@media (max-width: 768px) {
  .header {
    padding: 0 12px;
    height: 56px;
    width: 100%;
    max-width: 100vw;
    overflow-x: hidden;
  }
  
  .header-left {
    gap: 12px;
    min-width: 0;
    flex-shrink: 1;
  }
  
  .header-right {
    gap: 8px;
    flex-shrink: 0;
  }
}

.header-left {
  display: flex;
  align-items: center;
  gap: 20px;
  flex: 1;
}

.logo-horizontal {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-right: 30px;
  border-right: 1px solid rgba(0, 0, 0, 0.06);
  margin-right: 20px;
}

html.dark .logo-horizontal {
  border-right-color: rgba(255, 255, 255, 0.1);
}

.logo-horizontal .logo-text {
  font-size: 18px;
  font-weight: 600;
  color: #303133;
  white-space: nowrap;
}

html.dark .logo-horizontal .logo-text {
  color: #e5eaf3;
}

.horizontal-menu {
  flex: 1;
  border-bottom: none !important;
}

.horizontal-menu :deep(.el-menu-item) {
  height: 60px;
  line-height: 60px;
  border-bottom: 2px solid transparent;
  transition: all 0.3s;
}

.horizontal-menu :deep(.el-menu-item:hover) {
  background-color: var(--theme-color-alpha-10) !important;
  border-bottom-color: var(--el-color-primary);
}

.horizontal-menu :deep(.el-menu-item.is-active) {
  background-color: var(--theme-color-alpha-15) !important;
  border-bottom-color: var(--el-color-primary);
  font-weight: 600;
}

.horizontal-menu :deep(.el-menu-item .el-icon) {
  margin-right: 8px;
}

.header.has-menu {
  height: auto;
  min-height: 60px;
  padding: 0;
}

.header.has-menu .header-left {
  padding-left: 24px;
}

.header.has-menu .header-right {
  padding-right: 24px;
}

.collapse-icon {
  cursor: pointer;
  transition: color 0.3s;
}

.collapse-icon:hover {
  color: var(--el-color-primary);
}

.refresh-icon {
  cursor: pointer;
  transition: all 0.3s;
  margin-left: 12px;
}

.refresh-icon:hover {
  color: var(--el-color-primary);
}

.refresh-icon.refreshing {
  animation: rotate 1s linear infinite;
  color: var(--el-color-primary);
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* 自定义面包屑样式 */
.custom-breadcrumb {
  display: flex;
  align-items: center;
  font-size: 14px;
  gap: 8px;
}

.breadcrumb-link {
  color: #606266;
  text-decoration: none;
  cursor: pointer;
  transition: color 0.3s;
  font-weight: 400;
}

html.dark .breadcrumb-link {
  color: var(--el-text-color-secondary);
}

.breadcrumb-link:hover {
  color: var(--el-color-primary);
}

.breadcrumb-separator {
  color: #C0C4CC;
  margin: 0 4px;
}

html.dark .breadcrumb-separator {
  color: var(--el-text-color-placeholder);
}

.breadcrumb-current {
  color: #303133;
  font-weight: 500;
}

html.dark .breadcrumb-current {
  color: var(--el-text-color-primary);
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.header-icon {
  cursor: pointer;
  transition: all 0.3s;
  color: #606266 !important;
  padding: 6px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
}

.header-icon:hover {
  color: var(--el-color-primary) !important;
  background-color: var(--theme-color-alpha-10);
}

:deep(.header-icon svg) {
  fill: currentColor;
}

:deep(.header-icon path) {
  fill: currentColor;
}

.header-badge {
  display: inline-flex;
  align-items: center;
}

:deep(.el-badge__content) {
  border: 1px solid #fff;
}

.language-selector {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 8px;
  transition: background-color 0.3s;
}

.user-info:hover {
  background-color: #f5f5f5;
}

html.dark .user-info:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.username {
  font-size: 14px;
  color: #303133;
  transition: color 0.3s;
}

html.dark .username {
  color: var(--el-text-color-primary);
}

/* 移动端优化 */
@media (max-width: 768px) {
  .username {
    display: none;
  }
  
  .user-info {
    padding: 8px;
  }
  
  .header-icon {
    padding: 4px;
    width: 28px;
    height: 28px;
  }
  
  .header-icon svg {
    width: 20px !important;
    height: 20px !important;
  }
  
  /* 小屏幕隐藏搜索图标 */
  .header-right > .el-tooltip:first-child {
    display: none;
  }
  
  /* 隐藏语言切换下拉菜单的文字，只保留图标 */
  .language-selector {
    padding: 0;
  }
  
  /* 用户信息区域优化 */
  .user-info {
    padding: 4px 8px;
    gap: 6px;
  }
  
  .user-info .el-avatar {
    width: 32px !important;
    height: 32px !important;
  }
}

.main-content {
  background: transparent;
  padding: 24px;
  overflow-y: auto;
  position: relative;
  z-index: 1;
  transition: background 0.3s;
}

html.dark .main-content {
  background: transparent;
}

/* 移动端内容区调整 */
@media (max-width: 768px) {
  .main-content {
    padding: 16px;
  }
}

/* 路由动画 */
.fade-transform-leave-active,
.fade-transform-enter-active {
  transition: all 0.3s;
}

.fade-transform-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.fade-transform-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}

/* 移动端面包屑调整 */
@media (max-width: 768px) {
  .custom-breadcrumb {
    font-size: 13px;
  }
  
  .breadcrumb-link,
  .breadcrumb-current {
    max-width: 100px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}

/* 小屏幕面包屑优化 */
@media (max-width: 576px) {
  .custom-breadcrumb {
    display: none;
  }
}

/* 暗黑模式切换动画 - 使用 View Transition API */
::view-transition-old(root),
::view-transition-new(root) {
  animation: none;
  mix-blend-mode: normal;
}

/* 切换到暗黑模式 - 从左下角扩散 */
html[data-theme-transition="to-dark"]::view-transition-new(root) {
  animation: reveal-dark 0.7s cubic-bezier(0.4, 0, 0.2, 1);
}

html[data-theme-transition="to-dark"]::view-transition-old(root) {
  animation: hide-light 0.7s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: -1;
}

@keyframes reveal-dark {
  from {
    clip-path: circle(0% at 0% 100%);
  }
  to {
    clip-path: circle(150% at 0% 100%);
  }
}

@keyframes hide-light {
  from {
    clip-path: circle(150% at 0% 100%);
  }
  to {
    clip-path: circle(150% at 0% 100%);
  }
}

/* 切换到亮色模式 - 从右上角扩散 */
html[data-theme-transition="to-light"]::view-transition-new(root) {
  animation: reveal-light 0.7s cubic-bezier(0.4, 0, 0.2, 1);
}

html[data-theme-transition="to-light"]::view-transition-old(root) {
  animation: hide-dark 0.7s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: -1;
}

@keyframes reveal-light {
  from {
    clip-path: circle(0% at 100% 0%);
  }
  to {
    clip-path: circle(150% at 100% 0%);
  }
}

@keyframes hide-dark {
  from {
    clip-path: circle(150% at 100% 0%);
  }
  to {
    clip-path: circle(150% at 100% 0%);
  }
}

/* 混合布局样式 */
.sidebar-mix {
  background-color: #f5f7fa;
  border-right: 1px solid #e4e7ed;
}

html.dark .sidebar-mix {
  background-color: #1a1a1a;
  border-right: 1px solid rgba(255, 255, 255, 0.1);
}

.sidebar-mix .logo {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 0 20px;
  background-color: transparent;
  border-bottom: none;
}

.mix-menu-divider {
  height: 1px;
  background: linear-gradient(90deg, transparent, #e4e7ed, transparent);
  margin: 0 20px;
}

html.dark .mix-menu-divider {
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
}

.mix-menu-subtitle {
  padding: 16px 20px 12px;
  font-size: 13px;
  font-weight: 600;
  color: #909399;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

html.dark .mix-menu-subtitle {
  color: #6b7280;
}

/* 双列布局样式 */
.sidebar-icons {
  width: 70px !important;
  background-color: #ffffff;
  border-right: 1px solid #e4e7ed;
}

html.dark .sidebar-icons {
  background-color: #0f0f0f;
  border-right: 1px solid rgba(255, 255, 255, 0.1);
}

.logo-icon-only {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid #e4e7ed;
}

html.dark .logo-icon-only {
  border-bottom-color: rgba(255, 255, 255, 0.1);
}

.sidebar-icons :deep(.el-menu) {
  border-right: none;
  width: 70px;
}

.sidebar-icons :deep(.el-menu-item) {
  padding: 0 !important;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 60px;
  line-height: 60px;
}

.sidebar-icons :deep(.el-menu-item .el-icon) {
  margin: 0 !important;
  font-size: 24px;
}

.sidebar-submenu {
  background-color: #f5f7fa;
  border-right: 1px solid #e4e7ed;
}

html.dark .sidebar-submenu {
  background-color: #141414;
  border-right: 1px solid rgba(255, 255, 255, 0.1);
}

.sidebar-submenu .logo {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 0 20px;
  background-color: transparent;
  border-bottom: none;
}

.submenu-divider {
  height: 1px;
  background: linear-gradient(90deg, transparent, #e4e7ed, transparent);
  margin: 0 20px;
}

html.dark .submenu-divider {
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
}

.submenu-section-title {
  padding: 16px 20px 12px;
  font-size: 13px;
  font-weight: 600;
  color: #909399;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

html.dark .submenu-section-title {
  color: #6b7280;
}

/* 面包屑标签样式 */
.breadcrumb-tabs {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  overflow-x: auto;
  padding: 0 8px;
}

.breadcrumb-tabs::-webkit-scrollbar {
  height: 0;
}

.breadcrumb-tab {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid #e4e7ed;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
  white-space: nowrap;
  user-select: none;
}

html.dark .breadcrumb-tab {
  background: rgba(44, 44, 44, 0.8);
  border-color: rgba(255, 255, 255, 0.1);
}

.breadcrumb-tab:hover {
  background: rgba(255, 255, 255, 1);
  border-color: var(--el-color-primary);
  box-shadow: 0 2px 8px var(--theme-color-alpha-20);
}

html.dark .breadcrumb-tab:hover {
  background: rgba(44, 44, 44, 1);
  border-color: var(--el-color-primary);
}

.breadcrumb-tab.is-active {
  background: var(--el-color-primary);
  border-color: var(--el-color-primary);
  color: #fff;
}

.breadcrumb-tab.is-active .tab-icon,
.breadcrumb-tab.is-active .tab-title {
  color: #fff;
}

.tab-icon {
  font-size: 16px;
  color: #606266;
  transition: color 0.3s;
}

html.dark .tab-icon {
  color: #a8abb2;
}

.tab-title {
  font-size: 14px;
  font-weight: 500;
  color: #303133;
  transition: color 0.3s;
}

html.dark .tab-title {
  color: #e5eaf3;
}

.tab-close {
  margin-left: 4px;
  color: #909399;
  transition: all 0.3s;
  border-radius: 3px;
  padding: 2px;
}

.tab-close:hover {
  color: #f56c6c;
  background: rgba(245, 108, 108, 0.1);
}

.breadcrumb-tab.is-active .tab-close {
  color: rgba(255, 255, 255, 0.8);
}

.breadcrumb-tab.is-active .tab-close:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.2);
}

/* 布局模式过渡 */
.layout-vertical,
.layout-horizontal,
.layout-mix,
.layout-columns {
  transition: all 0.3s ease;
}
</style>
