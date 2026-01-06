import { ref, onMounted, onUnmounted } from 'vue'

/**
 * 响应式工具 - 用于判断当前设备类型和屏幕尺寸
 * 
 * 断点说明：
 * xs: < 768px (手机)
 * sm: >= 768px (平板)
 * md: >= 992px (小屏电脑)
 * lg: >= 1200px (大屏电脑)
 * xl: >= 1920px (超大屏)
 */

export function useResponsive() {
  // 屏幕宽度
  const screenWidth = ref(window.innerWidth)
  
  // 设备类型判断
  const isMobile = ref(window.innerWidth < 768)
  const isTablet = ref(window.innerWidth >= 768 && window.innerWidth < 992)
  const isDesktop = ref(window.innerWidth >= 992)
  
  // 断点判断
  const breakpoints = ref({
    xs: window.innerWidth < 768,
    sm: window.innerWidth >= 768 && window.innerWidth < 992,
    md: window.innerWidth >= 992 && window.innerWidth < 1200,
    lg: window.innerWidth >= 1200 && window.innerWidth < 1920,
    xl: window.innerWidth >= 1920
  })
  
  // 更新所有响应式状态
  const updateResponsiveState = () => {
    const width = window.innerWidth
    screenWidth.value = width
    
    isMobile.value = width < 768
    isTablet.value = width >= 768 && width < 992
    isDesktop.value = width >= 992
    
    breakpoints.value = {
      xs: width < 768,
      sm: width >= 768 && width < 992,
      md: width >= 992 && width < 1200,
      lg: width >= 1200 && width < 1920,
      xl: width >= 1920
    }
  }
  
  // 监听窗口大小变化
  const handleResize = () => {
    updateResponsiveState()
  }
  
  onMounted(() => {
    window.addEventListener('resize', handleResize)
    updateResponsiveState()
  })
  
  onUnmounted(() => {
    window.removeEventListener('resize', handleResize)
  })
  
  return {
    screenWidth,
    isMobile,
    isTablet,
    isDesktop,
    breakpoints
  }
}

