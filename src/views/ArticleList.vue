<template>
  <div class="article-list-page">
    <!-- 顶部搜索和筛选栏 -->
    <div class="toolbar-section">
      <div class="search-bar">
        <el-input
          v-model="searchKeyword"
          :placeholder="t('article.searchPlaceholder')"
          clearable
          class="search-input"
          @keyup.enter="handleSearch"
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
      </div>
      
      <!-- 筛选器组 - 移动端并排显示 -->
      <div class="filter-group">
        <!-- 小程序筛选 -->
        <div class="miniprogram-filter">
          <el-select 
            v-model="currentMiniprogram" 
            :placeholder="t('article.allMiniprograms')"
            clearable
            @change="handleMiniprogramChange"
          >
            <el-option 
              v-for="mp in miniprogramList" 
              :key="mp._id" 
              :label="mp.name" 
              :value="mp.appId" 
            />
          </el-select>
        </div>
        
        <!-- 分类筛选 -->
        <div class="category-filter">
          <el-select 
            v-model="currentCategory" 
            placeholder="全部分类"
            clearable
            @change="handleCategoryChange"
          >
            <el-option 
              v-for="cat in categoryList" 
              :key="cat.value" 
              :label="cat.label" 
              :value="cat.value" 
            />
          </el-select>
        </div>
      </div>
      
      <div class="year-tabs">
        <span 
          v-for="year in yearTabs" 
          :key="year.value"
          class="year-tab"
          :class="{ active: currentYear === year.value }"
          @click="handleYearChange(year.value)"
        >
          {{ year.label }}
        </span>
      </div>
      
      <el-button type="primary" class="add-btn" @click="goToPublish">
        {{ t('article.addNew') }}
      </el-button>
    </div>
    
    <!-- 文章列表 -->
    <div class="article-grid" v-loading="loading">
      <div 
        v-for="(article, index) in articleList" 
        :key="article._id"
        class="article-card"
      >
        <!-- 封面图片区域 - 点击跳转详情 -->
        <div 
          class="card-cover" 
          :style="{ background: article.coverImage ? 'transparent' : getGradientBg(index) }"
          @click="goToDetail(article._id)"
        >
          <img v-if="article.coverImage" :src="article.coverImage" :alt="article.title" />
          <div v-else class="cover-placeholder-3d">
            <div class="shape shape-1"></div>
            <div class="shape shape-2"></div>
            <div class="shape shape-3"></div>
          </div>
          <span class="category-tag">{{ article.category || t('article.uncategorized') }}</span>
        </div>
        
        <!-- 卡片内容区域 -->
        <div class="card-content">
          <div class="card-info" @click="goToDetail(article._id)">
            <h3 class="card-title">{{ article.title }}</h3>
            <div class="card-meta">
              <span class="meta-date">
                <el-icon><Calendar /></el-icon>
                {{ formatDate(article.createdAt) }}
              </span>
              <span class="meta-views">
                <el-icon><View /></el-icon>
                {{ article.viewCount || 0 }}
              </span>
            </div>
          </div>
          
          <!-- 操作按钮 -->
          <div class="card-actions" @click.stop>
            <el-button 
              type="primary" 
              text
              size="small"
              @click="goToEdit(article._id)"
            >
              <el-icon><Edit /></el-icon>
            </el-button>
            <el-button 
              type="danger" 
              text
              size="small"
              @click="handleDelete(article)"
            >
              <el-icon><Delete /></el-icon>
            </el-button>
          </div>
        </div>
      </div>
      
      <!-- 空状态 -->
      <div v-if="!loading && articleList.length === 0" class="empty-state">
        <el-empty :description="t('article.noData')">
          <el-button type="primary" @click="goToPublish">{{ t('article.publishFirst') }}</el-button>
        </el-empty>
      </div>
    </div>
    
    <!-- 分页 -->
    <div class="pagination-section" v-if="total > pageSize">
      <el-pagination
        v-model:current-page="currentPage"
        :page-size="pageSize"
        :total="total"
        layout="prev, pager, next"
        @current-change="handlePageChange"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ElMessage } from 'element-plus'
import { Search, Calendar, View, Edit, Delete } from '@element-plus/icons-vue'
import { getArticles, deleteArticle, getCategories } from '@/api/article'
import { ElMessageBox } from 'element-plus'
import { getMiniPrograms } from '@/api/miniprogram'

const router = useRouter()
const { t } = useI18n()

// 数据
const articleList = ref([])
const miniprogramList = ref([])
const categoryList = ref([{ label: '全部', value: '' }])
const loading = ref(false)
const searchKeyword = ref('')
const currentYear = ref('all')
const currentMiniprogram = ref('')
const currentCategory = ref('')
const currentPage = ref(1)
const pageSize = ref(15)
const total = ref(0)

// 默认封面图 - 使用渐变色背景
const gradientCovers = [
  'linear-gradient(135deg, #f5e6d3 0%, #e8d4c4 50%, #d4c0b0 100%)',
  'linear-gradient(135deg, #e8d5f0 0%, #d4c0e8 50%, #c0b0d8 100%)',
  'linear-gradient(135deg, #d5e8f0 0%, #c0d4e8 50%, #b0c0d8 100%)',
  'linear-gradient(135deg, #f0e8d5 0%, #e8d4c0 50%, #d8c0b0 100%)',
  'linear-gradient(135deg, #e8f0d5 0%, #d4e8c0 50%, #c0d8b0 100%)',
  'linear-gradient(135deg, #f0d5e8 0%, #e8c0d4 50%, #d8b0c0 100%)',
]
const defaultCover = 'https://picsum.photos/400/300?random='

// 获取渐变背景
const getGradientBg = (index) => {
  return gradientCovers[index % gradientCovers.length]
}

// 年份选项
const yearTabs = computed(() => {
  const currentYearNum = new Date().getFullYear()
  const years = [{ label: 'All', value: 'all' }]
  for (let i = currentYearNum; i >= 2019; i--) {
    years.push({ label: String(i), value: String(i) })
  }
  return years
})

// 获取小程序列表
const fetchMiniPrograms = async () => {
  try {
    const res = await getMiniPrograms()
    if (res.success || res.code === 200) {
      miniprogramList.value = res.data?.list || res.data || []
    } else {
      // 使用模拟数据
      miniprogramList.value = [
        { _id: '1', name: '美食推荐', appId: 'wx1234567890abcdef' },
        { _id: '2', name: '学习笔记', appId: 'wxabcdef1234567890' },
        { _id: '3', name: '生活助手', appId: 'wx0987654321fedcba' }
      ]
    }
  } catch (error) {
    console.error('获取小程序列表失败:', error)
    miniprogramList.value = [
      { _id: '1', name: '美食推荐', appId: 'wx1234567890abcdef' },
      { _id: '2', name: '学习笔记', appId: 'wxabcdef1234567890' },
      { _id: '3', name: '生活助手', appId: 'wx0987654321fedcba' }
    ]
  }
}

// 获取分类列表
const fetchCategories = async () => {
  try {
    const res = await getCategories()
    if (res.code === 200 && res.data) {
      // 兼容数组和对象格式
      let categoriesData = []
      if (Array.isArray(res.data)) {
        categoriesData = res.data
      } else if (res.data.list && Array.isArray(res.data.list)) {
        categoriesData = res.data.list
      }
      
      // 默认添加"全部"选项
      const categories = [{ label: '全部分类', value: '' }]
      categoriesData.forEach(cat => {
        categories.push({
          label: typeof cat === 'string' ? cat : (cat.name || ''),
          value: typeof cat === 'string' ? cat : (cat.value || cat.name || '')
        })
      })
      categoryList.value = categories
    } else {
      // 接口返回失败，只保留全部选项
      categoryList.value = [{ label: '全部分类', value: '' }]
    }
  } catch (error) {
    console.error('获取分类列表失败:', error)
    // 接口请求失败，只保留全部选项
    categoryList.value = [{ label: '全部分类', value: '' }]
  }
}

// 获取文章列表
const fetchArticles = async () => {
  loading.value = true
  try {
    const params = {
      page: currentPage.value,
      pageSize: pageSize.value
    }
    if (searchKeyword.value) {
      params.keyword = searchKeyword.value
    }
    if (currentYear.value !== 'all') {
      params.year = currentYear.value
    }
    if (currentMiniprogram.value) {
      params.appId = currentMiniprogram.value
    }
    if (currentCategory.value) {
      params.category = currentCategory.value
    }
    
    const res = await getArticles(params)
    if (res.code === 200) {
      const list = res.data.list || res.data || []
      // 兼容 _id 和 id 字段
      articleList.value = list.map(item => ({
        ...item,
        _id: item._id || item.id
      }))
      total.value = res.data.total || articleList.value.length
    } else {
      // 使用模拟数据
      generateMockData()
    }
  } catch (error) {
    console.error('获取文章列表失败:', error)
    // 使用模拟数据
    generateMockData()
  } finally {
    loading.value = false
  }
}

// 小程序切换
const handleMiniprogramChange = () => {
  currentPage.value = 1
  fetchArticles()
}

// 分类切换
const handleCategoryChange = () => {
  currentPage.value = 1
  fetchArticles()
}

// 生成模拟数据
const generateMockData = () => {
  const categories = ['Node.js', '浏览器', 'MongoDB', 'MongoDB', 'Node.js', 'Node.js', 'Node.js', 'Node.js', 'GPT', 'Nuxt', 'Vue', 'CSS', '浏览器', 'Vue', 'JavaScript']
  const titles = [
    'Node.js + Docker自动化部署',
    'HTTP 协议',
    'MongoDB 数据库基本操作',
    'Mac os 安装 MongoDB',
    'npm、yarn、nrm 常用命令',
    'Node.js 包管理工具',
    'Node.js 模块化',
    'Node.js学习笔记',
    '最好用的ChatGPT应用',
    'Nuxt 百度收录 robots 和 sitemap',
    'Vue3+TS+Vite 项目搭建笔记（更新中）',
    'CSS 根据系统自动切换主题方案',
    '浏览器-安全',
    'Vue-Router4',
    'Event Loop（事件循环）'
  ]
  
  const dates = [
    '2024-08-26', '2024-02-22', '2023-11-30', '2023-11-15', '2023-11-07',
    '2023-10-31', '2023-10-25', '2023-10-15', '2023-05-22', '2023-04-07',
    '2023-04-03', '2023-04-01', '2023-03-28', '2023-02-08', '2023-01-03'
  ]
  
  const views = [56, 109, 66, 59, 91, 53, 40, 198, 78, 109, 516, 184, 116, 135, 161]
  
  articleList.value = titles.map((title, index) => ({
    _id: `article_${index + 1}`,
    title,
    category: categories[index],
    coverImage: '', // 使用渐变背景占位
    createdAt: dates[index],
    viewCount: views[index]
  }))
  total.value = articleList.value.length
}

// 格式化日期
const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

// 搜索
const handleSearch = () => {
  currentPage.value = 1
  fetchArticles()
}

// 年份切换
const handleYearChange = (year) => {
  currentYear.value = year
  currentPage.value = 1
  fetchArticles()
}

// 分页变化
const handlePageChange = (page) => {
  currentPage.value = page
  fetchArticles()
}

// 跳转到详情
const goToDetail = (id) => {
  if (!id) {
    console.error('文章ID无效')
    return
  }
  router.push(`/system/article/${id}`)
}

// 跳转到编辑页
const goToEdit = (id) => {
  if (!id) {
    console.error('文章ID无效')
    return
  }
  router.push(`/system/article/edit/${id}`)
}

// 删除文章
const handleDelete = async (article) => {
  try {
    await ElMessageBox.confirm(
      `确定要删除文章 "${article.title}" 吗？`,
      '删除确认',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    await deleteArticle(article._id)
    ElMessage.success('删除成功')
    fetchArticles()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('删除失败:', error)
      ElMessage.error('删除失败')
    }
  }
}

// 跳转到发布页
const goToPublish = () => {
  router.push('/system/article/publish')
}

onMounted(() => {
  fetchMiniPrograms()
  fetchCategories()
  fetchArticles()
})
</script>

<style scoped>
.article-list-page {
  padding: 24px;
  background: var(--el-bg-color);
  min-height: calc(100vh - 120px);
}

/* 工具栏 */
.toolbar-section {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 24px;
  flex-wrap: wrap;
  width: 100%;
  box-sizing: border-box;
}

.search-bar {
  flex: 0 0 280px;
  min-width: 0;
  max-width: 100%;
}

.search-input {
  width: 100%;
}

.miniprogram-filter {
  flex: 0 0 160px;
  min-width: 0;
  max-width: 100%;
}

.miniprogram-filter :deep(.el-select) {
  width: 100%;
}

.category-filter {
  flex: 0 0 160px;
  min-width: 0;
  max-width: 100%;
}

.category-filter :deep(.el-select) {
  width: 100%;
}

/* 筛选器组 */
.filter-group {
  display: contents;
}

.search-input :deep(.el-input__wrapper) {
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.year-tabs {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  flex-wrap: wrap;
}

.year-tab {
  padding: 6px 16px;
  font-size: 14px;
  color: var(--el-text-color-secondary);
  cursor: pointer;
  border-radius: 6px;
  transition: all 0.3s;
  border: 1px solid transparent;
}

.year-tab:hover {
  color: var(--el-color-primary);
  background: var(--el-color-primary-light-9);
}

.year-tab.active {
  color: var(--el-color-primary);
  background: var(--el-color-primary-light-9);
  border-color: var(--el-color-primary);
  font-weight: 500;
}

.add-btn {
  margin-left: auto;
  border-radius: 8px;
  padding: 10px 24px;
}

/* 文章网格 */
.article-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
  min-height: 300px;
}

.article-card {
  background: var(--el-bg-color);
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  border: 1px solid var(--el-border-color-lighter);
}

.article-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

.card-cover {
  position: relative;
  width: 100%;
  height: 260px;
  overflow: hidden;
}

.card-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.article-card:hover .card-cover img {
  transform: scale(1.05);
}

.card-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
}

.card-info {
  flex: 1;
  min-width: 0;
  cursor: pointer;
}

.card-title {
  font-size: 13px;
  font-weight: 500;
  color: var(--el-text-color-primary);
  margin: 0 0 6px 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 11px;
  color: var(--el-text-color-secondary);
}

.meta-date,
.meta-views {
  display: flex;
  align-items: center;
  gap: 2px;
}

.meta-date .el-icon,
.meta-views .el-icon {
  font-size: 11px;
}

/* 操作按钮 - 在card-content右侧 */
.card-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.article-card:hover .card-actions {
  opacity: 1;
}

.card-actions .el-button {
  padding: 6px;
  font-size: 16px;
}

.card-actions .el-button .el-icon {
  font-size: 16px;
}

/* 3D形状占位图 */
.cover-placeholder-3d {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.shape {
  position: absolute;
  border-radius: 50%;
  opacity: 0.7;
}

.shape-1 {
  width: 50px;
  height: 50px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.4) 100%);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1), inset 0 -4px 16px rgba(0, 0, 0, 0.05);
  left: 30%;
  top: 20%;
}

.shape-2 {
  width: 35px;
  height: 35px;
  background: linear-gradient(135deg, rgba(180, 160, 220, 0.8) 0%, rgba(160, 140, 200, 0.6) 100%);
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.1);
  right: 25%;
  bottom: 30%;
  border-radius: 10px;
  transform: rotate(15deg);
}

.shape-3 {
  width: 20px;
  height: 20px;
  background: linear-gradient(180deg, rgba(220, 200, 180, 0.9) 0%, rgba(200, 180, 160, 0.7) 100%);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  left: 45%;
  bottom: 20%;
}

.category-tag {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 2px 8px;
  background: rgba(91, 143, 249, 0.9);
  color: #fff;
  font-size: 10px;
  border-radius: 4px;
  backdrop-filter: blur(4px);
  font-weight: 500;
}

/* 空状态 */
.empty-state {
  grid-column: 1 / -1;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
}

/* 分页 */
.pagination-section {
  display: flex;
  justify-content: center;
  margin-top: 32px;
}

/* 响应式 - 大屏幕 */
@media (max-width: 1600px) {
  .article-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

@media (max-width: 1200px) {
  .article-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 900px) {
  .article-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }
  
  .card-cover {
    height: 140px;
  }
}

/* 响应式 - 移动端 */
@media (max-width: 768px) {
  .article-list-page {
    padding: 16px;
  }
  
  .toolbar-section {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }
  
  .search-bar {
    flex: none;
    width: 100%;
  }
  
  .search-bar .search-input {
    width: 100%;
  }
  
  /* 筛选器组 - 并排显示 */
  .filter-group {
    display: flex;
    gap: 12px;
    width: 100%;
  }
  
  .miniprogram-filter,
  .category-filter {
    flex: 1;
    min-width: 0;
  }
  
  .miniprogram-filter :deep(.el-select),
  .category-filter :deep(.el-select) {
    width: 100%;
  }
  
  .year-tabs {
    width: 100%;
    justify-content: flex-start;
    overflow-x: auto;
    flex-wrap: nowrap;
    padding-bottom: 8px;
    -webkit-overflow-scrolling: touch;
  }
  
  .year-tab {
    flex-shrink: 0;
    padding: 4px 12px;
    font-size: 13px;
  }
  
  .add-btn {
    margin-left: 0;
    width: 100%;
  }
  
  .article-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
    min-height: 200px;
  }
  
  .card-cover {
    height: 170px;
  }
  
  .card-actions {
    opacity: 1;
  }
  
  .card-content {
    padding: 8px 10px;
  }
  
  .card-title {
    font-size: 12px;
    margin-bottom: 4px;
  }
  
  .card-meta {
    font-size: 10px;
    gap: 6px;
  }
  
  .category-tag {
    font-size: 9px;
    padding: 2px 6px;
  }
}

/* 小屏幕适配 */
@media (max-width: 480px) {
  .article-list-page {
    padding: 12px;
  }
  
  .toolbar-section {
    gap: 10px;
  }
  
  /* 搜索框全宽 */
  .search-bar {
    width: 100%;
  }
  
  /* 筛选器组 - 并排显示 */
  .filter-group {
    display: flex;
    gap: 10px;
    width: 100%;
  }
  
  .miniprogram-filter,
  .category-filter {
    flex: 1;
    min-width: 0;
  }
  
  .year-tabs {
    gap: 4px;
  }
  
  .year-tab {
    padding: 4px 10px;
    font-size: 12px;
  }
  
  .article-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    min-height: 150px;
  }
  
  .card-cover {
    height: 170px;
  }
  
  .card-actions {
    opacity: 1;
  }
}

/* 超小屏幕适配 */
@media (max-width: 375px) {
  .article-list-page {
    padding: 10px;
  }
  
  .toolbar-section {
    gap: 8px;
  }
  
  .search-input :deep(.el-input__wrapper) {
    padding: 0 8px;
  }
  
  .search-input :deep(.el-input__inner) {
    font-size: 14px;
  }
  
  /* 筛选器组 - 超小屏幕也并排 */
  .filter-group {
    gap: 8px;
  }
  
  .miniprogram-filter :deep(.el-select .el-input__inner),
  .category-filter :deep(.el-select .el-input__inner) {
    font-size: 13px;
    padding-left: 8px;
    padding-right: 24px;
  }
  
  .miniprogram-filter :deep(.el-input__wrapper),
  .category-filter :deep(.el-input__wrapper) {
    padding: 0 8px;
  }
  
  .year-tab {
    padding: 3px 8px;
    font-size: 11px;
  }
  
  .add-btn {
    padding: 8px 16px;
    font-size: 14px;
  }
  
  .article-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  
  .card-cover {
    height: 160px;
  }
  
  .card-title {
    font-size: 14px;
  }
  
  .card-meta {
    font-size: 11px;
  }
}

/* 暗黑模式适配 */
html.dark .article-card {
  background: var(--el-bg-color-overlay);
  border-color: var(--el-border-color);
}

html.dark .search-input :deep(.el-input__wrapper) {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}
</style>

