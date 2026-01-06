import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useLayoutStore = defineStore('layout', () => {
  // 布局模式：vertical(垂直), horizontal(水平), mix(混合), columns(双列)
  const layoutMode = ref(localStorage.getItem('layoutMode') || 'vertical')
  
  // 主题模式：light(浅色), dark(深色), system(系统)
  const themeMode = ref(localStorage.getItem('theme') || 'light')
  
  // 菜单风格
  const menuStyle = ref(localStorage.getItem('menuStyle') || 'default')
  
  // 设置布局模式
  const setLayoutMode = (mode) => {
    layoutMode.value = mode
    localStorage.setItem('layoutMode', mode)
  }
  
  // 设置主题模式
  const setThemeMode = (mode) => {
    themeMode.value = mode
    localStorage.setItem('theme', mode)
    
    // 应用主题
    if (mode === 'dark') {
      document.documentElement.classList.add('dark')
    } else if (mode === 'light') {
      document.documentElement.classList.remove('dark')
    } else {
      // 系统主题
      const isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches
      if (isDarkMode) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    }
  }
  
  // 设置菜单风格
  const setMenuStyle = (style) => {
    menuStyle.value = style
    localStorage.setItem('menuStyle', style)
  }
  
  return {
    layoutMode,
    themeMode,
    menuStyle,
    setLayoutMode,
    setThemeMode,
    setMenuStyle
  }
})

