/**
 * 主题色工具函数
 */

// hex 转 rgb
export const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null
}

// 混合颜色
export const mixColor = (color1, color2, weight) => {
  const rgb1 = hexToRgb(color1)
  const rgb2 = hexToRgb(color2)
  
  if (!rgb1 || !rgb2) return color1
  
  const w = weight
  const w2 = 1 - w
  
  const r = Math.round(rgb1.r * w2 + rgb2.r * w)
  const g = Math.round(rgb1.g * w2 + rgb2.g * w)
  const b = Math.round(rgb1.b * w2 + rgb2.b * w)
  
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`
}

// 应用主题色到全局
export const applyThemeColor = (color) => {
  if (!color) return
  
  // 设置主色
  document.documentElement.style.setProperty('--el-color-primary', color)
  
  // 生成浅色系列
  const lightColors = {
    'light-3': mixColor(color, '#ffffff', 0.3),
    'light-5': mixColor(color, '#ffffff', 0.5),
    'light-7': mixColor(color, '#ffffff', 0.7),
    'light-8': mixColor(color, '#ffffff', 0.8),
    'light-9': mixColor(color, '#ffffff', 0.9),
  }
  
  // 生成深色系列
  const darkColors = {
    'dark-2': mixColor(color, '#000000', 0.2),
  }
  
  // 应用所有颜色变量
  Object.entries(lightColors).forEach(([key, value]) => {
    document.documentElement.style.setProperty(`--el-color-primary-${key}`, value)
  })
  
  Object.entries(darkColors).forEach(([key, value]) => {
    document.documentElement.style.setProperty(`--el-color-primary-${key}`, value)
  })
  
  // 生成透明度变体（用于卡片边框、悬停效果等）
  const rgb = hexToRgb(color)
  if (rgb) {
    document.documentElement.style.setProperty('--theme-color-alpha-10', `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.1)`)
    document.documentElement.style.setProperty('--theme-color-alpha-15', `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.15)`)
    document.documentElement.style.setProperty('--theme-color-alpha-20', `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.2)`)
    document.documentElement.style.setProperty('--theme-color-alpha-30', `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.3)`)
    document.documentElement.style.setProperty('--theme-color-alpha-40', `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.4)`)
    document.documentElement.style.setProperty('--theme-color-alpha-50', `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.5)`)
  }
}

// 初始化主题色（从 localStorage 读取）
export const initThemeColor = () => {
  const savedColor = localStorage.getItem('themeColor')
  if (savedColor) {
    applyThemeColor(savedColor)
  } else {
    // 使用默认主题色
    applyThemeColor('#5b8ff9')
  }
}

