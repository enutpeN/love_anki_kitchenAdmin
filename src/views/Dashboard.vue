<template>
  <div class="dashboard">
    <!-- 数据卡片 -->
    <div class="stat-cards">
      <div class="stat-card-wrapper">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <div class="stat-info">
              <div class="stat-label">{{ t('dashboard.mealCount') }}</div>
              <div class="stat-value">{{ todayStats.mealCount || 0 }}</div>
              <div class="stat-change positive">
                {{ t('dashboard.vsYesterday') }} <el-icon><CaretTop /></el-icon>15%
              </div>
            </div>
            <div class="stat-icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
              <el-icon :size="32"><DataLine /></el-icon>
            </div>
          </div>
        </el-card>
      </div>
      
      <div class="stat-card-wrapper">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <div class="stat-info">
              <div class="stat-label">{{ t('dashboard.dailyConsumption') }}</div>
              <div class="stat-value">¥{{ todayStats.totalSpent || 0 }}</div>
              <div class="stat-change positive">
                {{ t('dashboard.vsYesterday') }} <el-icon><CaretTop /></el-icon>8%
              </div>
            </div>
            <div class="stat-icon" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
              <el-icon :size="32"><Dish /></el-icon>
            </div>
          </div>
        </el-card>
      </div>
      
      <div class="stat-card-wrapper">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <div class="stat-info">
              <div class="stat-label">{{ t('dashboard.satisfaction') }}</div>
              <div class="stat-value">{{ todayStats.satisfactionPercent || 0 }}%</div>
              <div class="stat-change positive">
                {{ todayStats.avgRatingStars || 0 }} / 5 <el-icon><Star /></el-icon>
              </div>
            </div>
            <div class="stat-icon" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
              <el-icon :size="32"><StarFilled /></el-icon>
            </div>
          </div>
        </el-card>
      </div>
      
      <div class="stat-card-wrapper">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <div class="stat-info">
              <div class="stat-label">{{ t('dashboard.mood') }}</div>
              <div class="stat-value">😊</div>
              <div class="stat-change positive">
                {{ t('dashboard.happy') }} 92%
              </div>
            </div>
            <div class="stat-icon" style="background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);">
              <el-icon :size="32"><Sunny /></el-icon>
            </div>
          </div>
        </el-card>
      </div>
      
      <div class="stat-card-wrapper">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <div class="stat-info">
              <div class="stat-label">{{ t('dashboard.hunger') }}</div>
              <div class="stat-value">68%</div>
              <div class="stat-change">
                {{ t('dashboard.moderate') }}
              </div>
            </div>
            <div class="stat-icon" style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);">
              <el-icon :size="32"><User /></el-icon>
            </div>
          </div>
        </el-card>
      </div>
    </div>
    
    <!-- 图表区域 -->
    <el-row :gutter="20" class="chart-row">
      <el-col :xs="24" :lg="12">
        <el-card shadow="hover" class="chart-card">
          <template #header>
            <div class="card-header">
              <span class="card-title">{{ t('dashboard.nutrition') }}</span>
              <span class="card-subtitle">{{ t('dashboard.nutritionBalance') }} <span class="positive">{{ t('dashboard.good') }}</span></span>
            </div>
          </template>
          <div ref="barChartRef" class="chart-container"></div>
          <div class="chart-stats">
            <div class="chart-stat-item">
              <div class="stat-label">{{ t('dashboard.protein') }}</div>
              <div class="stat-value">85g</div>
            </div>
            <div class="chart-stat-item">
              <div class="stat-label">{{ t('dashboard.vitamin') }}</div>
              <div class="stat-value">{{ t('dashboard.sufficient') }}</div>
            </div>
            <div class="chart-stat-item">
              <div class="stat-label">{{ t('dashboard.fiber') }}</div>
              <div class="stat-value">28g</div>
            </div>
            <div class="chart-stat-item">
              <div class="stat-label">{{ t('dashboard.carbohydrate') }}</div>
              <div class="stat-value">320g</div>
            </div>
          </div>
        </el-card>
      </el-col>
      
      <el-col :xs="24" :lg="12">
        <el-card shadow="hover" class="chart-card">
          <template #header>
            <div class="card-header">
              <span class="card-title">{{ t('dashboard.taste') }}</span>
              <span class="card-subtitle">{{ t('dashboard.mostPopular') }} <span class="positive">{{ t('dashboard.homeStyle') }}</span></span>
            </div>
          </template>
          <div ref="lineChartRef" class="chart-container"></div>
        </el-card>
      </el-col>
    </el-row>
    
    <!-- 底部信息区域 -->
    <el-row :gutter="20" class="bottom-row">
      <el-col :xs="24" :lg="16">
        <el-card shadow="hover" class="info-card">
          <template #header>
            <div class="card-header">
              <span class="card-title">{{ t('dashboard.monthlyOverview') }}</span>
              <div class="tabs">
                <el-button 
                  v-for="tab in [t('dashboard.thisMonth'), t('dashboard.lastMonth'), t('dashboard.thisYear')]" 
                  :key="tab"
                  :type="activeTab === tab ? 'primary' : ''"
                  :text="activeTab !== tab"
                  size="small"
                  @click="activeTab = tab"
                >
                  {{ tab }}
                </el-button>
              </div>
            </div>
          </template>
          <el-table :data="monthlyStats" style="width: 100%">
            <el-table-column prop="date" :label="t('dashboard.date')" width="120" />
            <el-table-column prop="mealCount" :label="t('dashboard.mealCountPeople')" />
            <el-table-column prop="totalAmount" :label="t('dashboard.totalAmount')" />
            <el-table-column prop="avgSatisfaction" :label="t('dashboard.avgSatisfaction')">
              <template #default="{ row }">
                <div style="display: flex; align-items: center; gap: 4px;">
                  <span>{{ row.avgSatisfaction }}</span>
                  <el-icon v-if="row.avgSatisfaction >= 4.5" style="color: #67c23a;"><Star /></el-icon>
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="status" :label="t('dashboard.status')">
              <template #default="{ row }">
                <el-tag :type="getStatusType(row.status)" size="small">
                  {{ translateStatus(row.status) }}
                </el-tag>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
      
      <el-col :xs="24" :lg="8">
        <el-card shadow="hover" class="info-card">
          <template #header>
            <div class="card-header">
              <span class="card-title">{{ t('dashboard.healthAdvice') }}</span>
              <el-badge :value="5" class="badge">
                <span class="card-subtitle">{{ t('dashboard.pending') }}</span>
              </el-badge>
            </div>
          </template>
          <el-timeline>
            <el-timeline-item
              v-for="(activity, index) in healthAdvices"
              :key="index"
              :timestamp="getTranslatedTime(activity.timeOfDay, activity.time)"
              placement="top"
              :color="activity.completed ? '#67c23a' : '#5b8ff9'"
              :icon="activity.completed ? Check : null"
            >
              <div class="activity-content">
                <div class="activity-title">
                  <el-icon v-if="activity.icon" :style="{ marginRight: '8px', color: activity.iconColor }">
                    <component :is="activity.icon" />
                  </el-icon>
                  {{ t(`dashboard.${activity.titleKey}`) }}
                </div>
                <div class="activity-desc">{{ t(`dashboard.${activity.descKey}`) }}</div>
              </div>
            </el-timeline-item>
          </el-timeline>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import * as echarts from 'echarts'
import {
  DataLine,
  Dish,
  StarFilled,
  Sunny,
  User,
  Star,
  CaretTop,
  CaretBottom,
  Check,
  Bell,
  Position,
  Clock,
  Apple,
  Document
} from '@element-plus/icons-vue'

const { t } = useI18n()

const barChartRef = ref(null)
const lineChartRef = ref(null)
const activeTab = ref(t('dashboard.thisMonth'))

let barChart = null
let lineChart = null

// 响应式数据
const todayStats = ref({
  mealCount: 0,
  totalSpent: 0,
  // 星级均值(1-5)
  avgRatingStars: 0,
  // 满意度百分比(0-100)
  satisfactionPercent: 0,
  // 心情/饥饿度（可选展示）
  avgMood: null,
  avgHunger: null
})

const monthlyStats = ref([])

const tasteAnalysis = ref({
  today: [],
  yesterday: []
})

const healthAdvices = ref([])

// 辅助函数
const translateStatus = (status) => {
  return t(`dashboard.${status}`)
}

const getStatusType = (status) => {
  return status === 'excellent' ? 'success' : status === 'fair' ? 'primary' : 'warning'
}

const getTranslatedTime = (timeOfDay, time) => {
  return `${t(`dashboard.${timeOfDay}`)} ${time}`
}

const initBarChart = () => {
  if (!barChartRef.value) return
  
  barChart = echarts.init(barChartRef.value)
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      },
      formatter: function(params) {
        const item = params[0]
        return `${item.name}<br/>${item.seriesName}: ${item.value}g`
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: [t('dashboard.protein'), t('dashboard.vitamin'), t('dashboard.fiber'), t('dashboard.carbohydrate')],
      axisLine: {
        lineStyle: {
          color: '#e5e7eb'
        }
      },
      axisLabel: {
        color: '#6b7280',
        interval: 0,
        rotate: 0
      }
    },
    yAxis: {
      type: 'value',
      name: `${t('dashboard.intake')}(g)`,
      splitLine: {
        lineStyle: {
          color: '#f3f4f6'
        }
      },
      axisLabel: {
        color: '#6b7280'
      }
    },
    series: [
      {
        name: t('dashboard.intake'),
        data: [85, 120, 28, 320],
        type: 'bar',
        barWidth: '50%',
        itemStyle: {
          color: function(params) {
            const colors = [
              new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#667eea' },
                { offset: 1, color: '#667eea99' }
              ]),
              new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#f093fb' },
                { offset: 1, color: '#f093fb99' }
              ]),
              new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#67c23a' },
                { offset: 1, color: '#67c23a99' }
              ]),
              new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#4facfe' },
                { offset: 1, color: '#4facfe99' }
              ])
            ]
            return colors[params.dataIndex]
          },
          borderRadius: [8, 8, 0, 0]
        }
      }
    ]
  }
  barChart.setOption(option)
}

const initLineChart = () => {
  if (!lineChartRef.value) return
  
  lineChart = echarts.init(lineChartRef.value)
  updateLineChart()
}

const updateLineChart = () => {
  if (!lineChart) return
  
  const option = {
    tooltip: {
      trigger: 'axis',
      formatter: function(params) {
        const item = params[0]
        return `${item.name}<br/>${t('dashboard.orders')}: ${item.value}`
      }
    },
    legend: {
      data: [t('dashboard.today'), t('dashboard.yesterday')],
      top: 10,
      textStyle: {
        color: '#6b7280'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '15%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: [t('dashboard.sweetSour'), t('dashboard.fresh'), t('dashboard.homeStyle'), t('dashboard.mild'), t('dashboard.medium'), t('dashboard.spicy'), t('dashboard.salty')],
      axisLine: {
        lineStyle: {
          color: '#e5e7eb'
        }
      },
      axisLabel: {
        color: '#6b7280',
        interval: 0
      }
    },
    yAxis: {
      type: 'value',
      name: t('dashboard.orders'),
      splitLine: {
        lineStyle: {
          color: '#f3f4f6'
        }
      },
      axisLabel: {
        color: '#6b7280'
      }
    },
    series: [
      {
        name: t('dashboard.today'),
        data: tasteAnalysis.value.today.length > 0 ? tasteAnalysis.value.today : [45, 38, 72, 56, 42, 28, 50],
        type: 'line',
        smooth: true,
        lineStyle: {
          color: '#5b8ff9',
          width: 3
        },
        itemStyle: {
          color: '#5b8ff9'
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#5b8ff955' },
            { offset: 1, color: '#5b8ff900' }
          ])
        }
      },
      {
        name: t('dashboard.yesterday'),
        data: tasteAnalysis.value.yesterday.length > 0 ? tasteAnalysis.value.yesterday : [38, 42, 68, 50, 45, 32, 48],
        type: 'line',
        smooth: true,
        lineStyle: {
          color: '#f093fb',
          width: 2,
          type: 'dashed'
        },
        itemStyle: {
          color: '#f093fb'
        }
      }
    ]
  }
  lineChart.setOption(option)
}

const handleResize = () => {
  barChart?.resize()
  lineChart?.resize()
}

import { getDashboardStats } from '@/api/dashboard'
import { ElMessage } from 'element-plus'

// 加载仪表盘数据
const loadDashboardData = async () => {
  try {
    const res = await getDashboardStats()
    console.log('Dashboard API Response:', res)
    
    if (res.success && res.data) {
      const data = res.data
      
      // 更新今日统计
      if (data.todayStats) {
        todayStats.value = {
          mealCount: data.todayStats.mealCount || 0,
          totalSpent: data.todayStats.totalSpent || 0,
          avgRatingStars: data.todayStats.avgRatingStars || 0,
          satisfactionPercent: data.todayStats.satisfactionPercent || 0,
          avgMood: data.todayStats.avgMood ?? null,
          avgHunger: data.todayStats.avgHunger ?? null
        }
      }
      
      // 更新月度统计
      if (data.monthlyStats && Array.isArray(data.monthlyStats)) {
        monthlyStats.value = data.monthlyStats
      }
      
      // 更新口味分析
      if (data.tasteAnalysis) {
        tasteAnalysis.value = {
          today: data.tasteAnalysis.today || [],
          yesterday: data.tasteAnalysis.yesterday || []
        }
        // 更新折线图
        updateLineChart()
      }
      
      // 更新健康建议（需要转换图标）
      if (data.healthAdvices && Array.isArray(data.healthAdvices)) {
        healthAdvices.value = data.healthAdvices.map(advice => ({
          ...advice,
          icon: getIconComponent(advice.icon)
        }))
      }
      
      console.log('Dashboard data loaded successfully')
    }
  } catch (error) {
    console.error('获取仪表盘数据失败:', error)
    ElMessage.error('获取仪表盘数据失败，请稍后重试')
  }
}

// 图标组件映射
const getIconComponent = (iconName) => {
  const iconMap = {
    'Bell': Bell,
    'Position': Position,
    'Clock': Clock,
    'Apple': Apple,
    'Document': Document
  }
  return iconMap[iconName] || Bell
}

onMounted(async () => {
  // 初始化图表
  initBarChart()
  initLineChart()
  
  // 加载数据
  await loadDashboardData()
  
  // 监听窗口大小变化
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  barChart?.dispose()
  lineChart?.dispose()
})
</script>

<style scoped>
.dashboard {
  width: 100%;
  position: relative;
  z-index: 1;
}

.stat-cards {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.stat-card-wrapper {
  flex: 1;
  min-width: 200px;
}

.stat-card {
  border-radius: 20px;
  height: 100%;
  background: rgba(255, 255, 255, 0.8) !important;
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.6);
  box-shadow: 0 8px 32px var(--theme-color-alpha-15) !important;
  transition: all 0.3s ease;
}

html.dark .stat-card {
  background: var(--el-bg-color-overlay) !important;
  border: 1px solid var(--el-border-color);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3) !important;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 48px var(--theme-color-alpha-30) !important;
  border-color: var(--theme-color-alpha-20);
}

html.dark .stat-card:hover {
  box-shadow: 0 12px 48px rgba(0, 0, 0, 0.5) !important;
}

/* 大屏幕优化 - 确保5个卡片均分一行 */
@media (min-width: 1200px) {
  .stat-card-wrapper {
    flex: 1 1 calc(20% - 16px);
    max-width: calc(20% - 16px);
  }
}

/* 中等屏幕 - 3个一行 */
@media (min-width: 768px) and (max-width: 1199px) {
  .stat-card-wrapper {
    flex: 1 1 calc(33.333% - 14px);
    max-width: calc(33.333% - 14px);
  }
}

/* 小屏幕 - 2个一行 */
@media (min-width: 576px) and (max-width: 767px) {
  .stat-card-wrapper {
    flex: 1 1 calc(50% - 10px);
    max-width: calc(50% - 10px);
  }
}

/* 移动端优化 - 1个一行 */
@media (max-width: 575px) {
  .stat-cards {
    gap: 16px;
  }
  
  .stat-card-wrapper {
    flex: 1 1 100%;
    max-width: 100%;
  }
  
  .stat-card {
    border-radius: 16px;
  }
  
  .stat-card:hover {
    transform: translateY(-2px);
  }
}

.stat-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stat-info {
  flex: 1;
}

.stat-label {
  font-size: 14px;
  color: #909399;
  margin-bottom: 8px;
  transition: color 0.3s;
}

html.dark .stat-label {
  color: var(--el-text-color-secondary);
}

.stat-value {
  font-size: 28px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 8px;
  transition: color 0.3s;
}

html.dark .stat-value {
  color: var(--el-text-color-primary);
}

/* 移动端字体调整 */
@media (max-width: 768px) {
  .stat-value {
    font-size: 24px;
  }
  
  .stat-label {
    font-size: 13px;
  }
}

.stat-change {
  font-size: 12px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.stat-change.positive {
  color: #67c23a;
}

.stat-change.negative {
  color: #f56c6c;
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

/* 移动端图标调整 */
@media (max-width: 768px) {
  .stat-icon {
    width: 50px;
    height: 50px;
  }
}

.chart-row {
  margin-bottom: 20px;
}

.chart-card {
  border-radius: 20px;
  margin-bottom: 20px;
  height: 100%;
  background: rgba(255, 255, 255, 0.8) !important;
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.6);
  box-shadow: 0 8px 32px var(--theme-color-alpha-15) !important;
  transition: all 0.3s ease;
}

html.dark .chart-card {
  background: var(--el-bg-color-overlay) !important;
  border: 1px solid var(--el-border-color);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3) !important;
}

.chart-card:hover {
  box-shadow: 0 12px 48px var(--theme-color-alpha-30) !important;
  border-color: var(--theme-color-alpha-20);
}

html.dark .chart-card:hover {
  box-shadow: 0 12px 48px rgba(0, 0, 0, 0.5) !important;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  transition: color 0.3s;
}

html.dark .card-title {
  color: var(--el-text-color-primary);
}

.card-subtitle {
  font-size: 14px;
  color: #909399;
  transition: color 0.3s;
}

html.dark .card-subtitle {
  color: var(--el-text-color-secondary);
}

.positive {
  color: #67c23a;
  font-weight: 500;
}

.chart-container {
  width: 100%;
  height: 280px;
}

/* 移动端图表高度调整 */
@media (max-width: 768px) {
  .chart-container {
    height: 240px;
  }
}

.chart-stats {
  display: flex;
  justify-content: space-around;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #f0f0f0;
  transition: border-color 0.3s;
}

html.dark .chart-stats {
  border-top: 1px solid var(--el-border-color);
}

/* 移动端图表统计调整 */
@media (max-width: 768px) {
  .chart-stats {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }
  
  .chart-stat-item {
    text-align: left;
  }
}

.chart-stat-item {
  text-align: center;
}

.chart-stat-item .stat-label {
  font-size: 14px;
  color: #909399;
  margin-bottom: 8px;
  transition: color 0.3s;
}

html.dark .chart-stat-item .stat-label {
  color: var(--el-text-color-secondary);
}

.chart-stat-item .stat-value {
  font-size: 20px;
  font-weight: 600;
  color: #303133;
  transition: color 0.3s;
}

html.dark .chart-stat-item .stat-value {
  color: var(--el-text-color-primary);
}

.bottom-row {
  margin-bottom: 20px;
}

.info-card {
  border-radius: 20px;
  margin-bottom: 20px;
  height: 100%;
  background: rgba(255, 255, 255, 0.8) !important;
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.6);
  box-shadow: 0 8px 32px var(--theme-color-alpha-15) !important;
  transition: all 0.3s ease;
}

html.dark .info-card {
  background: var(--el-bg-color-overlay) !important;
  border: 1px solid var(--el-border-color);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3) !important;
}

.info-card:hover {
  box-shadow: 0 12px 48px var(--theme-color-alpha-30) !important;
  border-color: var(--theme-color-alpha-20);
}

html.dark .info-card:hover {
  box-shadow: 0 12px 48px rgba(0, 0, 0, 0.5) !important;
}

.tabs {
  display: flex;
  gap: 8px;
}

.badge {
  margin-top: 0;
}

.activity-content {
  margin-bottom: 12px;
}

.activity-title {
  font-size: 14px;
  color: #303133;
  margin-bottom: 4px;
  transition: color 0.3s;
}

html.dark .activity-title {
  color: var(--el-text-color-primary);
}

.activity-desc {
  font-size: 12px;
  color: #909399;
  transition: color 0.3s;
}

html.dark .activity-desc {
  color: var(--el-text-color-secondary);
}

:deep(.el-card__header) {
  padding: 18px 20px;
  border-bottom: 1px solid #f0f0f0;
  transition: border-color 0.3s;
}

html.dark :deep(.el-card__header) {
  border-bottom: 1px solid var(--el-border-color);
}

:deep(.el-card__body) {
  padding: 20px;
}

:deep(.el-table) {
  font-size: 14px;
}

:deep(.el-timeline-item__timestamp) {
  font-size: 12px;
  color: #909399;
}

/* 移动端卡片调整 */
@media (max-width: 768px) {
  .chart-card,
  .info-card {
    border-radius: 16px;
    margin-bottom: 16px;
  }
  
  :deep(.el-card__header) {
    padding: 16px;
  }
  
  :deep(.el-card__body) {
    padding: 16px;
  }
}

/* 小屏幕标签调整 */
@media (max-width: 576px) {
  .tabs {
    flex-wrap: wrap;
  }
  
  .card-title {
    font-size: 15px;
  }
  
  .card-subtitle {
    font-size: 13px;
  }
}

/* 移动端表格优化 */
@media (max-width: 768px) {
  :deep(.el-table) {
    font-size: 13px;
  }
  
  :deep(.el-table td),
  :deep(.el-table th) {
    padding: 8px 0;
  }
  
  :deep(.el-avatar) {
    width: 32px;
    height: 32px;
  }
}

/* 移动端行间距调整 */
@media (max-width: 768px) {
  .chart-row,
  .bottom-row {
    margin-bottom: 16px;
  }
}
</style>
