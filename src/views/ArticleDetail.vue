<template>
  <div class="article-detail-page">
    <!-- 返回按钮 -->
    <div class="back-bar">
      <el-button text @click="goBack">
        <el-icon><ArrowLeft /></el-icon>
        {{ t('article.backToList') }}
      </el-button>
      <div class="action-btns">
        <el-button type="primary" plain @click="goEdit">
          <el-icon><Edit /></el-icon>
          {{ t('common.edit') }}
        </el-button>
        <el-button type="danger" plain @click="handleDelete">
          <el-icon><Delete /></el-icon>
          {{ t('common.delete') }}
        </el-button>
      </div>
    </div>
    
    <!-- 文章内容区 -->
    <div class="article-container" v-loading="loading">
      <!-- 文章标题 -->
      <h1 class="article-title">{{ article.title }}</h1>
      
      <!-- 文章元信息 -->
      <div class="article-meta">
        <span class="meta-item">
          <el-icon><Calendar /></el-icon>
          {{ formatDate(article.createdAt) }}
        </span>
        <span class="meta-item">
          <el-icon><View /></el-icon>
          {{ article.viewCount || 0 }} {{ t('article.views') }}
        </span>
        <span class="meta-item category">
          <el-icon><Collection /></el-icon>
          {{ article.category || t('article.uncategorized') }}
        </span>
      </div>
      
      <!-- 分割线 -->
      <el-divider />
      
      <!-- 文章正文 -->
      <div class="article-content">
        <div v-html="article.content" class="markdown-body"></div>
        
        <!-- 如果没有内容，显示占位 -->
        <div v-if="!article.content && !loading" class="content-placeholder">
          <h2>简介</h2>
          <h3>{{ article.category }} 是什么</h3>
          <p>{{ getCategoryDescription(article.category) }}，官方地址 <a href="javascript:void(0)" class="link-text">{{ getCategoryLink(article.category) }}</a></p>
          
          <h3>{{ article.category }} 的作用</h3>
          <p>{{ getCategoryUsage(article.category) }}</p>
          
          <h3>{{ article.category }} 的特点</h3>
          <p>相比于其他技术，{{ article.category }} 有如下特点：</p>
          <ol>
            <li>速度更快</li>
            <li>扩展性更强</li>
            <li>安全性更强</li>
          </ol>
          
          <h3>为什么选择 {{ article.category }}</h3>
          <p>{{ getCategoryReason(article.category) }}</p>
          
          <h3>核心概念</h3>
          <p>{{ article.category }} 中有几个重要概念需要掌握</p>
          <ul>
            <li>基础概念与入门指南</li>
            <li>核心特性与功能介绍</li>
            <li>实际应用场景与案例</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ArrowLeft, Calendar, View, Collection, Edit, Delete } from '@element-plus/icons-vue'
import { getArticleDetail, deleteArticle } from '@/api/article'

const route = useRoute()
const router = useRouter()
const { t } = useI18n()

// 数据
const article = ref({})
const loading = ref(false)

// 计算当前文章ID
const articleId = computed(() => route.params.id)

// 获取文章详情
const fetchArticleDetail = async () => {
  const id = articleId.value
  
  // 检查ID是否有效
  if (!id || id === 'undefined' || id === 'null') {
    console.error('文章ID无效:', id)
    ElMessage.error(t('article.invalidId'))
    // 延迟返回列表页
    setTimeout(() => {
      router.push('/system/article')
    }, 1500)
    return
  }
  
  loading.value = true
  try {
    const res = await getArticleDetail(id)
    if (res.code === 200 && res.data) {
      article.value = res.data
    } else {
      // 使用模拟数据
      generateMockData(id)
    }
  } catch (error) {
    console.error('获取文章详情失败:', error)
    // 使用模拟数据
    generateMockData(id)
  } finally {
    loading.value = false
  }
}

// 监听路由参数变化
watch(articleId, (newId) => {
  if (newId) {
    fetchArticleDetail()
  }
})

// 生成模拟数据
const generateMockData = (id) => {
  const categories = ['Node.js', 'MongoDB', 'Vue', 'CSS', 'JavaScript', '浏览器', 'GPT', 'Nuxt']
  const titles = {
    'article_1': 'Node.js + Docker自动化部署',
    'article_2': 'HTTP 协议',
    'article_3': 'MongoDB 数据库基本操作',
    'article_4': 'Mac os 安装 MongoDB',
    'article_5': 'npm、yarn、nrm 常用命令'
  }
  
  article.value = {
    _id: id,
    title: titles[id] || 'MongoDB 数据库基本操作',
    category: categories[Math.floor(Math.random() * categories.length)],
    createdAt: '2023-11-30',
    viewCount: Math.floor(Math.random() * 200) + 40,
    content: ''
  }
}

// 获取分类描述
const getCategoryDescription = (category) => {
  const descriptions = {
    'MongoDB': 'MongoDB 是一个基于分布式文件存储的数据库',
    'Node.js': 'Node.js 是一个基于 Chrome V8 引擎的 JavaScript 运行时环境',
    'Vue': 'Vue 是一个用于构建用户界面的渐进式 JavaScript 框架',
    'CSS': 'CSS 是用于描述 HTML 文档样式的样式表语言',
    'JavaScript': 'JavaScript 是一种轻量级的解释型或即时编译型的编程语言',
    '浏览器': '浏览器是 Web 浏览器的核心技术与原理',
    'GPT': 'GPT 是一种基于 Transformer 架构的大型语言模型',
    'Nuxt': 'Nuxt 是一个基于 Vue.js 的服务端渲染应用框架'
  }
  return descriptions[category] || '一个重要的技术领域'
}

// 获取分类链接
const getCategoryLink = (category) => {
  const links = {
    'MongoDB': 'https://www.mongodb.com/',
    'Node.js': 'https://nodejs.org/',
    'Vue': 'https://vuejs.org/',
    'CSS': 'https://developer.mozilla.org/en-US/docs/Web/CSS',
    'JavaScript': 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
    '浏览器': 'https://www.chromium.org/',
    'GPT': 'https://openai.com/',
    'Nuxt': 'https://nuxt.com/'
  }
  return links[category] || 'https://example.com'
}

// 获取分类用途
const getCategoryUsage = (category) => {
  const usages = {
    'MongoDB': '数据库（DataBase）是按照数据结构来组织、存储和管理数据的 应用程序。数据库的主要作用就是 管理数据，对数据进行 增（c）、删（d）、改（u）、查（r）',
    'Node.js': 'Node.js 的主要作用就是运行 JavaScript 代码在服务端环境，构建高性能的网络应用程序',
    'Vue': 'Vue 的主要作用是构建用户界面，通过声明式渲染和组件化开发提高开发效率',
    'CSS': 'CSS 的主要作用是定义网页的样式，包括布局、颜色、字体等视觉效果',
    'JavaScript': 'JavaScript 的主要作用是为网页添加交互性，实现动态效果和数据处理',
    '浏览器': '浏览器的主要作用是解析和渲染网页内容，执行 JavaScript 代码',
    'GPT': 'GPT 的主要作用是自然语言处理，生成文本、回答问题、进行对话等',
    'Nuxt': 'Nuxt 的主要作用是简化 Vue.js 应用的开发，提供服务端渲染和静态站点生成'
  }
  return usages[category] || '帮助开发者更高效地完成工作'
}

// 获取选择该技术的理由
const getCategoryReason = (category) => {
  const reasons = {
    'MongoDB': '操作语法与 JavaScript 类似，容易上手，学习成本低',
    'Node.js': '使用 JavaScript 语言，前后端统一，开发效率高',
    'Vue': '渐进式框架，学习曲线平缓，生态系统丰富',
    'CSS': '标准的网页样式语言，所有浏览器都支持',
    'JavaScript': '浏览器原生支持，是前端开发的基础语言',
    '浏览器': '了解浏览器原理有助于优化网页性能',
    'GPT': '强大的自然语言处理能力，应用场景广泛',
    'Nuxt': '开箱即用的配置，大大简化了 Vue 应用的开发流程'
  }
  return reasons[category] || '它是一个强大且易用的技术'
}

// 格式化日期
const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

// 返回列表
const goBack = () => {
  router.push('/system/article')
}

// 编辑文章
const goEdit = () => {
  if (articleId.value) {
    router.push({ name: 'ArticleEdit', params: { id: articleId.value } })
  }
}

// 删除文章
const handleDelete = () => {
  if (!articleId.value) return
  
  ElMessageBox.confirm(t('article.deleteConfirm'), t('article.deleteTitle'), {
    confirmButtonText: t('common.confirm'),
    cancelButtonText: t('common.cancel'),
    type: 'warning'
  }).then(async () => {
    try {
      await deleteArticle(articleId.value)
      ElMessage.success(t('article.deleteSuccess'))
      router.push('/system/article')
    } catch (error) {
      console.error('删除失败:', error)
      ElMessage.error(t('article.deleteFailed'))
    }
  }).catch(() => {})
}

onMounted(() => {
  fetchArticleDetail()
})
</script>

<style scoped>
.article-detail-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 24px;
}

/* 返回栏 */
.back-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.action-btns {
  display: flex;
  gap: 12px;
}

/* 文章容器 */
.article-container {
  background: var(--el-bg-color);
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  min-height: 600px;
}

/* 文章标题 */
.article-title {
  font-size: 32px;
  font-weight: 700;
  color: var(--el-text-color-primary);
  margin: 0 0 24px 0;
  line-height: 1.4;
}

/* 文章元信息 */
.article-meta {
  display: flex;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: var(--el-text-color-secondary);
}

.meta-item .el-icon {
  font-size: 16px;
}

.meta-item.category {
  color: var(--el-color-primary);
}

/* 文章正文 */
.article-content {
  font-size: 16px;
  line-height: 1.8;
  color: var(--el-text-color-regular);
}

.article-content :deep(h2) {
  font-size: 24px;
  font-weight: 600;
  color: var(--el-text-color-primary);
  margin: 32px 0 16px 0;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.article-content :deep(h3) {
  font-size: 20px;
  font-weight: 600;
  color: var(--el-text-color-primary);
  margin: 24px 0 12px 0;
}

.article-content :deep(p) {
  margin: 16px 0;
}

.article-content :deep(ul),
.article-content :deep(ol) {
  padding-left: 24px;
  margin: 16px 0;
}

.article-content :deep(li) {
  margin: 8px 0;
}

.article-content :deep(a) {
  color: var(--el-color-primary);
  text-decoration: none;
}

.article-content :deep(a:hover) {
  text-decoration: underline;
}

.article-content :deep(code) {
  background: var(--el-fill-color-light);
  padding: 2px 6px;
  border-radius: 4px;
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 14px;
}

.article-content :deep(pre) {
  background: var(--el-fill-color);
  padding: 16px;
  border-radius: 8px;
  overflow-x: auto;
}

.article-content :deep(pre code) {
  background: none;
  padding: 0;
}

.article-content :deep(blockquote) {
  border-left: 4px solid var(--el-color-primary);
  padding-left: 16px;
  margin: 16px 0;
  color: var(--el-text-color-secondary);
}

.article-content :deep(strong) {
  color: var(--el-text-color-primary);
  font-weight: 600;
}

/* 内容占位 */
.content-placeholder {
  padding-top: 16px;
}

.content-placeholder h2 {
  font-size: 24px;
  font-weight: 700;
  color: var(--el-text-color-primary);
  margin: 32px 0 16px 0;
}

.content-placeholder h2:first-child {
  margin-top: 0;
}

.content-placeholder h3 {
  font-size: 18px;
  font-weight: 600;
  color: var(--el-text-color-primary);
  margin: 24px 0 12px 0;
}

.content-placeholder p {
  margin: 12px 0;
  color: var(--el-text-color-regular);
  line-height: 1.8;
}

.content-placeholder ul,
.content-placeholder ol {
  padding-left: 24px;
  margin: 16px 0;
}

.content-placeholder li {
  margin: 8px 0;
  color: var(--el-text-color-regular);
  line-height: 1.8;
}

.content-placeholder .link-text {
  color: var(--el-color-primary);
  text-decoration: none;
}

.content-placeholder .link-text:hover {
  text-decoration: underline;
}

/* 响应式 */
@media (max-width: 768px) {
  .article-detail-page {
    padding: 16px;
  }
  
  .article-container {
    padding: 24px;
  }
  
  .article-title {
    font-size: 24px;
  }
  
  .article-meta {
    gap: 16px;
  }
  
  .meta-item {
    font-size: 13px;
  }
  
  .back-bar {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  
  .action-btns {
    width: 100%;
  }
  
  .action-btns .el-button {
    flex: 1;
  }
}

/* 暗黑模式 */
html.dark .article-container {
  background: var(--el-bg-color-overlay);
}
</style>

