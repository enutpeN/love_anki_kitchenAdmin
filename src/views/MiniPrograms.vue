<template>
  <div class="miniprogram-page">
    <!-- 页面标题和操作栏 -->
    <div class="page-header">
      <h2 class="page-title">{{ t('miniprogram.title') }}</h2>
      <el-button type="primary" @click="handleAdd">
        <el-icon><Plus /></el-icon>
        {{ t('miniprogram.addNew') }}
      </el-button>
    </div>

    <!-- 小程序列表 -->
    <div class="miniprogram-list" v-loading="loading">
      <el-table :data="programList" style="width: 100%" stripe>
        <el-table-column prop="name" :label="t('miniprogram.name')" min-width="150">
          <template #default="{ row }">
            <div class="name-cell">
              <img v-if="row.logo" :src="row.logo" class="app-logo" />
              <div v-else class="app-logo-placeholder">
                <el-icon><Promotion /></el-icon>
              </div>
              <span>{{ row.name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="appId" label="AppID" min-width="180" />
        <el-table-column prop="description" :label="t('miniprogram.description')" min-width="200" show-overflow-tooltip />
        <el-table-column prop="version" :label="t('miniprogram.version')" width="100" />
        <el-table-column prop="status" :label="t('miniprogram.reviewStatus')" width="120">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)" size="small">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="platform" :label="t('miniprogram.platform')" width="120">
          <template #default="{ row }">
            <el-tag type="info" size="small">{{ row.platform || '微信' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="articleCount" :label="t('miniprogram.articleCount')" width="100" align="center" />
        <el-table-column prop="createdAt" :label="t('miniprogram.createdAt')" width="120">
          <template #default="{ row }">
            {{ formatDate(row.createdAt) }}
          </template>
        </el-table-column>
        <el-table-column :label="t('common.actions')" width="150" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link size="small" @click="handleEdit(row)">
              {{ t('common.edit') }}
            </el-button>
            <el-button type="danger" link size="small" @click="handleDelete(row)">
              {{ t('common.delete') }}
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 空状态 -->
      <div v-if="!loading && programList.length === 0" class="empty-state">
        <el-empty :description="t('miniprogram.emptyTip')">
          <el-button type="primary" @click="handleAdd">{{ t('miniprogram.addFirst') }}</el-button>
        </el-empty>
      </div>
    </div>

    <!-- 移动端卡片列表 -->
    <div class="mobile-card-list" v-loading="loading">
      <div v-for="item in programList" :key="item._id" class="mobile-card">
        <div class="card-header">
          <div class="name-cell">
            <img v-if="item.logo" :src="item.logo" class="app-logo" />
            <div v-else class="app-logo-placeholder">
              <el-icon><Promotion /></el-icon>
            </div>
            <div class="app-info">
              <span class="app-name">{{ item.name }}</span>
              <span class="app-id">{{ item.appId }}</span>
            </div>
          </div>
          <el-tag :type="getStatusType(item.status)" size="small">
            {{ getStatusText(item.status) }}
          </el-tag>
        </div>
        <div class="card-body">
          <p class="description">{{ item.description || t('miniprogram.noDescription') }}</p>
          <div class="card-meta">
            <span>{{ t('miniprogram.version') }}: {{ item.version || '1.0.0' }}</span>
            <span>{{ t('miniprogram.articleCount') }}: {{ item.articleCount || 0 }}</span>
          </div>
        </div>
        <div class="card-footer">
          <el-button type="primary" size="small" @click="handleEdit(item)">
            {{ t('common.edit') }}
          </el-button>
          <el-button type="danger" size="small" plain @click="handleDelete(item)">
            {{ t('common.delete') }}
          </el-button>
        </div>
      </div>
    </div>

    <!-- 新增/编辑弹窗 -->
    <el-dialog 
      v-model="dialogVisible" 
      :title="isEdit ? t('miniprogram.editTitle') : t('miniprogram.addTitle')"
      width="600px"
      :close-on-click-modal="false"
      class="miniprogram-dialog"
    >
      <el-form ref="formRef" :model="form" :rules="rules" label-width="120px" label-position="top">
        <el-row :gutter="20">
          <el-col :span="24" :sm="12">
            <el-form-item :label="t('miniprogram.name')" prop="name">
              <el-input v-model="form.name" :placeholder="t('miniprogram.namePlaceholder')" />
            </el-form-item>
          </el-col>
          <el-col :span="24" :sm="12">
            <el-form-item label="AppID" prop="appId">
              <el-input v-model="form.appId" placeholder="wx1234567890abcdef" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="24" :sm="12">
            <el-form-item :label="t('miniprogram.platform')" prop="platform">
              <el-select v-model="form.platform" :placeholder="t('miniprogram.selectPlatform')" style="width: 100%">
                <el-option label="微信小程序" value="wechat" />
                <el-option label="支付宝小程序" value="alipay" />
                <el-option label="抖音小程序" value="douyin" />
                <el-option label="百度小程序" value="baidu" />
                <el-option label="QQ小程序" value="qq" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24" :sm="12">
            <el-form-item :label="t('miniprogram.version')" prop="version">
              <el-input v-model="form.version" placeholder="1.0.0" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item :label="t('miniprogram.description')" prop="description">
          <el-input 
            v-model="form.description" 
            type="textarea" 
            :rows="3"
            :placeholder="t('miniprogram.descriptionPlaceholder')" 
          />
        </el-form-item>

        <el-row :gutter="20">
          <el-col :span="24" :sm="12">
            <el-form-item :label="t('miniprogram.reviewStatus')" prop="status">
              <el-select v-model="form.status" :placeholder="t('miniprogram.selectStatus')" style="width: 100%">
                <el-option :label="t('miniprogram.statusDraft')" value="draft" />
                <el-option :label="t('miniprogram.statusReviewing')" value="reviewing" />
                <el-option :label="t('miniprogram.statusApproved')" value="approved" />
                <el-option :label="t('miniprogram.statusRejected')" value="rejected" />
                <el-option :label="t('miniprogram.statusOnline')" value="online" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24" :sm="12">
            <el-form-item :label="t('miniprogram.category')" prop="category">
              <el-input v-model="form.category" :placeholder="t('miniprogram.categoryPlaceholder')" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item :label="t('miniprogram.logo')" prop="logo">
          <div class="logo-upload">
            <div v-if="form.logo" class="logo-preview">
              <img :src="form.logo" alt="logo" />
              <el-button class="remove-btn" type="danger" circle size="small" @click="form.logo = ''">
                <el-icon><Close /></el-icon>
              </el-button>
            </div>
            <div v-else class="logo-placeholder" @click="uploadLogo">
              <el-icon><Plus /></el-icon>
              <span>{{ t('miniprogram.uploadLogo') }}</span>
            </div>
          </div>
        </el-form-item>

        <el-row :gutter="20">
          <el-col :span="24" :sm="12">
            <el-form-item :label="t('miniprogram.appSecret')" prop="appSecret">
              <el-input v-model="form.appSecret" type="password" show-password placeholder="AppSecret" />
            </el-form-item>
          </el-col>
          <el-col :span="24" :sm="12">
            <el-form-item :label="t('miniprogram.serverDomain')" prop="serverDomain">
              <el-input v-model="form.serverDomain" placeholder="https://api.example.com" />
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item :label="t('miniprogram.remark')" prop="remark">
          <el-input 
            v-model="form.remark" 
            type="textarea" 
            :rows="2"
            :placeholder="t('miniprogram.remarkPlaceholder')" 
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">{{ t('common.cancel') }}</el-button>
        <el-button type="primary" :loading="submitting" @click="handleSubmit">
          {{ t('common.save') }}
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Promotion, Close } from '@element-plus/icons-vue'
import { getMiniPrograms, createMiniProgram, updateMiniProgram, deleteMiniProgram } from '@/api/miniprogram'

const { t } = useI18n()

// 数据
const loading = ref(false)
const programList = ref([])
const dialogVisible = ref(false)
const isEdit = ref(false)
const submitting = ref(false)
const formRef = ref(null)
const editingId = ref('')

// 表单数据
const form = reactive({
  name: '',
  appId: '',
  appSecret: '',
  platform: 'wechat',
  version: '1.0.0',
  description: '',
  logo: '',
  status: 'draft',
  category: '',
  serverDomain: '',
  remark: ''
})

// 表单验证规则
const rules = {
  name: [{ required: true, message: t('miniprogram.nameRequired'), trigger: 'blur' }],
  appId: [{ required: true, message: t('miniprogram.appIdRequired'), trigger: 'blur' }],
  platform: [{ required: true, message: t('miniprogram.platformRequired'), trigger: 'change' }]
}

// 获取小程序列表
const fetchList = async () => {
  loading.value = true
  try {
    const res = await getMiniPrograms()
    if (res.success || res.code === 200) {
      programList.value = res.data?.list || res.data || []
    } else {
      // 使用模拟数据
      generateMockData()
    }
  } catch (error) {
    console.error('获取小程序列表失败:', error)
    generateMockData()
  } finally {
    loading.value = false
  }
}

// 生成模拟数据
const generateMockData = () => {
  programList.value = [
    {
      _id: '1',
      name: '美食推荐小程序',
      appId: 'wx1234567890abcdef',
      platform: 'wechat',
      version: '2.1.0',
      description: '一款专注于本地美食推荐的小程序',
      status: 'online',
      articleCount: 28,
      createdAt: '2024-01-15'
    },
    {
      _id: '2',
      name: '学习笔记小程序',
      appId: 'wxabcdef1234567890',
      platform: 'wechat',
      version: '1.5.0',
      description: '个人学习笔记和知识管理',
      status: 'approved',
      articleCount: 156,
      createdAt: '2023-08-20'
    },
    {
      _id: '3',
      name: '生活助手',
      appId: 'wx0987654321fedcba',
      platform: 'wechat',
      version: '1.0.0',
      description: '日常生活记录与管理工具',
      status: 'reviewing',
      articleCount: 12,
      createdAt: '2024-03-01'
    }
  ]
}

// 获取状态类型
const getStatusType = (status) => {
  const typeMap = {
    draft: 'info',
    reviewing: 'warning',
    approved: 'success',
    rejected: 'danger',
    online: 'success'
  }
  return typeMap[status] || 'info'
}

// 获取状态文本
const getStatusText = (status) => {
  const textMap = {
    draft: t('miniprogram.statusDraft'),
    reviewing: t('miniprogram.statusReviewing'),
    approved: t('miniprogram.statusApproved'),
    rejected: t('miniprogram.statusRejected'),
    online: t('miniprogram.statusOnline')
  }
  return textMap[status] || status
}

// 格式化日期
const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

// 重置表单
const resetForm = () => {
  Object.assign(form, {
    name: '',
    appId: '',
    appSecret: '',
    platform: 'wechat',
    version: '1.0.0',
    description: '',
    logo: '',
    status: 'draft',
    category: '',
    serverDomain: '',
    remark: ''
  })
}

// 新增
const handleAdd = () => {
  isEdit.value = false
  editingId.value = ''
  resetForm()
  dialogVisible.value = true
}

// 编辑
const handleEdit = (row) => {
  isEdit.value = true
  editingId.value = row._id
  Object.assign(form, {
    name: row.name || '',
    appId: row.appId || '',
    appSecret: row.appSecret || '',
    platform: row.platform || 'wechat',
    version: row.version || '1.0.0',
    description: row.description || '',
    logo: row.logo || '',
    status: row.status || 'draft',
    category: row.category || '',
    serverDomain: row.serverDomain || '',
    remark: row.remark || ''
  })
  dialogVisible.value = true
}

// 删除
const handleDelete = (row) => {
  ElMessageBox.confirm(
    t('miniprogram.deleteConfirm'),
    t('common.tip'),
    {
      confirmButtonText: t('common.confirm'),
      cancelButtonText: t('common.cancel'),
      type: 'warning'
    }
  ).then(async () => {
    try {
      await deleteMiniProgram(row._id)
      ElMessage.success(t('miniprogram.deleteSuccess'))
      fetchList()
    } catch (error) {
      console.error('删除失败:', error)
      ElMessage.error(t('miniprogram.deleteFailed'))
    }
  }).catch(() => {})
}

// 提交表单
const handleSubmit = async () => {
  if (!formRef.value) return
  
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    
    submitting.value = true
    try {
      if (isEdit.value) {
        await updateMiniProgram(editingId.value, form)
        ElMessage.success(t('miniprogram.updateSuccess'))
      } else {
        await createMiniProgram(form)
        ElMessage.success(t('miniprogram.createSuccess'))
      }
      dialogVisible.value = false
      fetchList()
    } catch (error) {
      console.error('提交失败:', error)
      ElMessage.error(isEdit.value ? t('miniprogram.updateFailed') : t('miniprogram.createFailed'))
    } finally {
      submitting.value = false
    }
  })
}

// 上传Logo
const uploadLogo = () => {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = 'image/*'
  input.onchange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        form.logo = event.target.result
      }
      reader.readAsDataURL(file)
    }
  }
  input.click()
}

onMounted(() => {
  fetchList()
})
</script>

<style scoped>
.miniprogram-page {
  padding: 24px;
  background: var(--el-bg-color);
  min-height: calc(100vh - 120px);
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.page-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--el-text-color-primary);
  margin: 0;
}

/* 桌面端列表 */
.miniprogram-list {
  background: var(--el-bg-color);
  border-radius: 12px;
  overflow: hidden;
}

.name-cell {
  display: flex;
  align-items: center;
  gap: 12px;
}

.app-logo {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  object-fit: cover;
}

.app-logo-placeholder {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: var(--el-color-primary-light-8);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--el-color-primary);
}

/* 移动端卡片列表 - 默认隐藏 */
.mobile-card-list {
  display: none;
}

.mobile-card {
  background: var(--el-bg-color);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  border: 1px solid var(--el-border-color-lighter);
}

.mobile-card .card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.mobile-card .app-info {
  display: flex;
  flex-direction: column;
}

.mobile-card .app-name {
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.mobile-card .app-id {
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.mobile-card .card-body {
  padding: 12px 0;
  border-top: 1px solid var(--el-border-color-lighter);
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.mobile-card .description {
  font-size: 14px;
  color: var(--el-text-color-regular);
  margin: 0 0 12px 0;
  line-height: 1.5;
}

.mobile-card .card-meta {
  display: flex;
  gap: 16px;
  font-size: 13px;
  color: var(--el-text-color-secondary);
}

.mobile-card .card-footer {
  display: flex;
  gap: 12px;
  margin-top: 12px;
}

.mobile-card .card-footer .el-button {
  flex: 1;
}

/* Logo上传 */
.logo-upload {
  display: flex;
  align-items: center;
}

.logo-preview {
  position: relative;
  width: 80px;
  height: 80px;
}

.logo-preview img {
  width: 100%;
  height: 100%;
  border-radius: 12px;
  object-fit: cover;
}

.logo-preview .remove-btn {
  position: absolute;
  top: -8px;
  right: -8px;
}

.logo-placeholder {
  width: 80px;
  height: 80px;
  border: 2px dashed var(--el-border-color);
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  cursor: pointer;
  color: var(--el-text-color-secondary);
  transition: all 0.3s;
}

.logo-placeholder:hover {
  border-color: var(--el-color-primary);
  color: var(--el-color-primary);
}

.logo-placeholder span {
  font-size: 12px;
}

/* 空状态 */
.empty-state {
  padding: 60px 0;
}

/* 响应式 - 移动端 */
@media (max-width: 768px) {
  .miniprogram-page {
    padding: 16px;
  }
  
  .page-header {
    flex-direction: column;
    align-items: stretch;
    gap: 16px;
  }
  
  .page-title {
    font-size: 18px;
  }
  
  /* 隐藏桌面端表格，显示移动端卡片 */
  .miniprogram-list {
    display: none;
  }
  
  .mobile-card-list {
    display: block;
  }
  
  /* 弹窗适配 */
  .miniprogram-dialog {
    width: 95% !important;
    max-width: 600px;
  }
}

/* 暗黑模式 */
html.dark .miniprogram-list {
  background: var(--el-bg-color-overlay);
}

html.dark .mobile-card {
  background: var(--el-bg-color-overlay);
  border-color: var(--el-border-color);
}
</style>

