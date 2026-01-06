import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/dark/css-vars.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import router from './router'
import i18n from './i18n'
import App from './App.vue'
import './style.css'
import { initThemeColor } from './utils/theme'

// 初始化主题色
initThemeColor()

const app = createApp(App)
const pinia = createPinia()

// 1. 注册所有图标（先于 Element Plus 注册）
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

// 2. 创建异步函数来初始化 Element Plus
const initializeElementPlus = async () => {
  try {
    // 获取当前语言
    let currentLang = 'zh'
    
    // 优先从 i18n 获取，如果 i18n 已初始化
    if (i18n && i18n.global && i18n.global.locale) {
      currentLang = i18n.global.locale.value
    } else {
      // 从 localStorage 获取
      currentLang = localStorage.getItem('language') || 'zh'
    }
    
    console.log('初始化 Element Plus，当前语言:', currentLang)
    
    let elementLocale = null
    
    // 动态导入语言包
    if (currentLang === 'zh') {
      try {
        // 尝试不同的导入方式
        const module = await import('element-plus/dist/locale/zh-cn.mjs')
        elementLocale = module.default
      } catch (error) {
        console.warn('使用备用方式导入中文语言包')
        const module = await import('element-plus/es/locale/lang/zh-cn')
        elementLocale = module.default || module
      }
    } else {
      try {
        const module = await import('element-plus/dist/locale/en.mjs')
        elementLocale = module.default
      } catch (error) {
        console.warn('使用备用方式导入英文语言包')
        const module = await import('element-plus/es/locale/lang/en')
        elementLocale = module.default || module
      }
    }
    
    console.log('Element Plus 语言包加载成功:', elementLocale?.name)
    
    // 3. 全局配置 Element Plus
    app.use(ElementPlus, {
      locale: elementLocale,
      size: 'default',
      zIndex: 2000
    })
    
    return true
  } catch (error) {
    console.error('初始化 Element Plus 失败:', error)
    
    // 降级方案：不使用语言包
    app.use(ElementPlus)
    return false
  }
}

// 4. 应用初始化流程
const initializeApp = async () => {
  console.log('开始初始化应用...')
  
  try {
    // 初始化 Element Plus
    await initializeElementPlus()
    
    // 注册 Pinia
    app.use(pinia)
    
    // 注册 i18n
    app.use(i18n)
    
    // 注册路由
    app.use(router)
    
    // 等待路由就绪
    await router.isReady()
    
    // 挂载应用
    app.mount('#app')
    
    console.log('✅ 应用启动成功')
    
  } catch (error) {
    console.error('❌ 应用初始化失败:', error)
    
    // 应急方案
    app.use(ElementPlus)
    app.use(pinia)
    app.use(i18n)
    app.use(router)
    app.mount('#app')
  }
}

// 5. 启动应用
initializeApp()

// 6. 监听语言变化，刷新页面以应用新配置
if (i18n && i18n.global && i18n.global.locale) {
  i18n.global.locale.watch((newLang) => {
    console.log('检测到语言变化:', newLang)
    
    // 延迟刷新，确保其他逻辑已完成
    setTimeout(() => {
      console.log('刷新页面以应用新的语言设置')
      window.location.reload()
    }, 500)
  })
}