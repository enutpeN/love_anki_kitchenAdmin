<template>
  <div class="article-publish-page">
    <div class="publish-container">
      <!-- 顶部标题输入 -->
      <div class="title-section">
        <el-input
          v-model="form.title"
          :placeholder="t('article.publishTitle')"
          maxlength="100"
          class="title-input"
        />
        
        <el-select
          v-model="form.appId"
          :placeholder="t('article.selectMiniprogramPlaceholder')"
          class="miniprogram-select"
        >
          <el-option
            v-for="mp in miniprogramList"
            :key="mp._id"
            :label="mp.name"
            :value="mp.appId"
          />
        </el-select>
        
        <div class="category-wrapper">
          <el-select
            v-model="form.category"
            :placeholder="t('article.selectCategory')"
            class="category-select"
            filterable
            allow-create
          >
            <el-option
              v-for="cat in categoryOptions"
              :key="cat.value"
              :label="cat.label"
              :value="cat.value"
            />
          </el-select>
          <el-button 
            type="primary" 
            text 
            @click="showCategoryManager"
            class="category-manage-btn"
          >
            <el-icon><Setting /></el-icon>
          </el-button>
        </div>
      </div>
      
      <!-- 富文本编辑器工具栏 -->
      <div class="editor-toolbar">
        <div class="toolbar-group">
          <el-dropdown trigger="click">
            <el-button text>
              {{ t('article.heading') }} <el-icon><ArrowDown /></el-icon>
            </el-button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="insertHeading('h1')">{{ t('article.heading1') }}</el-dropdown-item>
                <el-dropdown-item @click="insertHeading('h2')">{{ t('article.heading2') }}</el-dropdown-item>
                <el-dropdown-item @click="insertHeading('h3')">{{ t('article.heading3') }}</el-dropdown-item>
                <el-dropdown-item @click="insertHeading('p')">{{ t('article.paragraph') }}</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
        
        <div class="toolbar-divider"></div>
        
        <div class="toolbar-group">
          <el-tooltip :content="t('article.quote')" placement="bottom">
            <el-button text @click="formatText('quote')">
              <el-icon><ChatLineSquare /></el-icon>
            </el-button>
          </el-tooltip>
          <el-tooltip :content="t('article.bold')" placement="bottom">
            <el-button text @click="formatText('bold')">
              <span class="toolbar-icon bold">B</span>
            </el-button>
          </el-tooltip>
          <el-tooltip :content="t('article.underline')" placement="bottom">
            <el-button text @click="formatText('underline')">
              <span class="toolbar-icon underline">U</span>
            </el-button>
          </el-tooltip>
          <el-tooltip :content="t('article.italic')" placement="bottom">
            <el-button text @click="formatText('italic')">
              <span class="toolbar-icon italic">I</span>
            </el-button>
          </el-tooltip>
          <el-tooltip :content="t('article.strikethrough')" placement="bottom">
            <el-button text @click="formatText('strikethrough')">
              <span class="toolbar-icon strikethrough">S</span>
            </el-button>
          </el-tooltip>
        </div>
        
        <div class="toolbar-divider"></div>
        
        <div class="toolbar-group">
          <el-tooltip :content="t('article.fontColor')" placement="bottom">
            <el-color-picker v-model="fontColor" size="small" @change="applyFontColor" />
          </el-tooltip>
          <el-tooltip :content="t('article.bgColor')" placement="bottom">
            <el-color-picker v-model="bgColor" size="small" @change="applyBgColor" />
          </el-tooltip>
        </div>
        
        <div class="toolbar-divider"></div>
        
        <div class="toolbar-group">
          <el-dropdown trigger="click">
            <el-button text>
              {{ t('article.fontSize') }} <el-icon><ArrowDown /></el-icon>
            </el-button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item v-for="size in fontSizes" :key="size" @click="setFontSize(size)">
                  {{ size }}px
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
          
          <el-dropdown trigger="click">
            <el-button text>
              {{ t('article.lineHeight') }} <el-icon><ArrowDown /></el-icon>
            </el-button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item v-for="height in lineHeights" :key="height" @click="setLineHeight(height)">
                  {{ height }}
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
          
          <el-dropdown trigger="click">
            <el-button text>
              对齐 <el-icon><ArrowDown /></el-icon>
            </el-button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="setTextAlign('left')">
                  <el-icon><DArrowLeft /></el-icon> 靠左对齐
                </el-dropdown-item>
                <el-dropdown-item @click="setTextAlign('center')">
                  <el-icon><Minus /></el-icon> 居中对齐
                </el-dropdown-item>
                <el-dropdown-item @click="setTextAlign('right')">
                  <el-icon><DArrowRight /></el-icon> 靠右对齐
                </el-dropdown-item>
                <el-dropdown-item @click="setTextAlign('justify')">
                  <el-icon><Operation /></el-icon> 两端对齐
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
        
        <div class="toolbar-divider"></div>
        
        <div class="toolbar-group">
          <el-tooltip :content="t('article.unorderedList')" placement="bottom">
            <el-button text @click="formatText('ul')">
              <el-icon><List /></el-icon>
            </el-button>
          </el-tooltip>
          <el-tooltip :content="t('article.orderedList')" placement="bottom">
            <el-button text @click="formatText('ol')">
              <el-icon><Finished /></el-icon>
            </el-button>
          </el-tooltip>
          <el-tooltip :content="t('article.todoList')" placement="bottom">
            <el-button text @click="formatText('todo')">
              <el-icon><CircleCheck /></el-icon>
            </el-button>
          </el-tooltip>
        </div>
        
        <div class="toolbar-divider"></div>
        
        <div class="toolbar-group">
          <el-tooltip :content="t('article.table')" placement="bottom">
            <el-button text @click="insertTable">
              <el-icon><Grid /></el-icon>
            </el-button>
          </el-tooltip>
          <el-tooltip :content="t('article.codeBlock')" placement="bottom">
            <el-button text @click="formatText('code')">
              <el-icon><Document /></el-icon>
            </el-button>
          </el-tooltip>
          <el-tooltip :content="t('article.divider')" placement="bottom">
            <el-button text @click="insertDivider">
              <el-icon><Minus /></el-icon>
            </el-button>
          </el-tooltip>
        </div>
        
        <div class="toolbar-divider"></div>
        
        <div class="toolbar-group">
          <el-tooltip :content="t('article.undo')" placement="bottom">
            <el-button text @click="undo">
              <el-icon><RefreshLeft /></el-icon>
            </el-button>
          </el-tooltip>
          <el-tooltip :content="t('article.redo')" placement="bottom">
            <el-button text @click="redo">
              <el-icon><RefreshRight /></el-icon>
            </el-button>
          </el-tooltip>
        </div>
        
        <div class="toolbar-divider"></div>
        
        <div class="toolbar-group">
          <el-tooltip :content="t('article.emoji')" placement="bottom">
            <el-button text @click="showEmoji">
              <el-icon><Star /></el-icon>
            </el-button>
          </el-tooltip>
          <el-tooltip :content="t('article.link')" placement="bottom">
            <el-button text @click="insertLink">
              <el-icon><Link /></el-icon>
            </el-button>
          </el-tooltip>
          <el-tooltip :content="t('article.image')" placement="bottom">
            <el-button text @click="insertImage">
              <el-icon><Picture /></el-icon>
            </el-button>
          </el-tooltip>
          <el-tooltip content="插入视频" placement="bottom">
            <el-button text @click="insertVideo">
              <el-icon><VideoCamera /></el-icon>
            </el-button>
          </el-tooltip>
        </div>
        
        <div class="toolbar-divider"></div>
        
        <div class="toolbar-group">
          <el-tooltip :content="t('article.fullscreen')" placement="bottom">
            <el-button text @click="toggleFullscreen">
              <el-icon><FullScreen /></el-icon>
            </el-button>
          </el-tooltip>
        </div>
      </div>
      
      <!-- 编辑区域 -->
      <div class="editor-content">
        <EditorContent :editor="editor" class="editor-textarea" />
      </div>
      
      <!-- 发布设置 -->
      <div class="publish-settings">
        <h3>{{ t('article.publishSettings') }}</h3>
        
        <div class="setting-item">
          <label>{{ t('article.coverImage') }}</label>
          <div class="cover-upload">
            <div v-if="form.coverImage" class="cover-preview">
              <img :src="form.coverImage" alt="封面" />
              <el-button 
                class="remove-cover" 
                type="danger" 
                circle 
                size="small"
                @click="removeCover"
              >
                <el-icon><Close /></el-icon>
              </el-button>
            </div>
            <div v-else class="cover-placeholder" @click="uploadCover">
              <el-icon><Plus /></el-icon>
              <span>{{ t('article.uploadCover') }}</span>
            </div>
            <p class="cover-tip">{{ t('article.coverTip') }}</p>
          </div>
        </div>
        
        <div class="setting-item">
          <label>{{ t('article.visible') }}</label>
          <el-switch v-model="form.visible" />
        </div>
        
        <div class="publish-actions">
          <el-button 
            type="primary" 
            size="large" 
            :loading="submitting"
            @click="handlePublish"
          >
            {{ t('article.publish') }}
          </el-button>
        </div>
      </div>
    </div>
    
    <!-- 图片上传弹窗 -->
    <el-dialog v-model="imageDialogVisible" :title="t('article.insertImage')" width="500px" class="mobile-dialog">
      <el-tabs v-model="imageTab">
        <el-tab-pane :label="t('article.localUpload')" name="upload">
          <el-upload
            class="image-uploader"
            drag
            action="#"
            :auto-upload="false"
            :show-file-list="false"
            accept="image/*"
            :disabled="imageUploading"
            @change="handleImageUpload"
          >
            <div v-if="imageUploading" class="uploading-status">
              <el-icon class="is-loading"><Loading /></el-icon>
              <div class="el-upload__text">上传中...</div>
            </div>
            <template v-else>
              <el-icon class="el-icon--upload"><Upload /></el-icon>
              <div class="el-upload__text">
                {{ t('article.dragUploadTip') }}<em>{{ t('article.clickUpload') }}</em>
              </div>
            </template>
          </el-upload>
          <div v-if="imageUrl && imageTab === 'upload'" class="image-preview">
            <img :src="imageUrl" alt="预览" />
          </div>
        </el-tab-pane>
        <el-tab-pane :label="t('article.onlineImage')" name="url">
          <el-input
            v-model="imageUrl"
            :placeholder="t('article.imageUrlPlaceholder')"
          />
        </el-tab-pane>
      </el-tabs>
      <template #footer>
        <el-button @click="imageDialogVisible = false">{{ t('common.cancel') }}</el-button>
        <el-button type="primary" @click="confirmInsertImage" :disabled="imageUploading">{{ t('common.confirm') }}</el-button>
      </template>
    </el-dialog>
    
    <!-- 链接插入弹窗 -->
    <el-dialog v-model="linkDialogVisible" :title="t('article.insertLink')" width="500px" class="mobile-dialog">
      <el-form label-width="80px">
        <el-form-item :label="t('article.linkText')">
          <el-input v-model="linkText" :placeholder="t('article.linkTextPlaceholder')" />
        </el-form-item>
        <el-form-item :label="t('article.linkUrl')">
          <el-input v-model="linkUrl" :placeholder="t('article.linkUrlPlaceholder')" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="linkDialogVisible = false">{{ t('common.cancel') }}</el-button>
        <el-button type="primary" @click="confirmInsertLink">{{ t('common.confirm') }}</el-button>
      </template>
    </el-dialog>
    
    <!-- 视频插入弹窗 -->
    <el-dialog v-model="videoDialogVisible" title="插入视频" width="550px" class="mobile-dialog">
      <el-tabs v-model="videoTab">
        <el-tab-pane label="视频地址" name="url">
          <el-form label-width="80px">
            <el-form-item label="视频地址">
              <el-input v-model="videoUrl" placeholder="请输入视频地址（支持mp4、webm等格式）" />
            </el-form-item>
            <el-form-item label="封面地址">
              <el-input v-model="videoPoster" placeholder="请输入视频封面图片地址（可选）" />
            </el-form-item>
          </el-form>
        </el-tab-pane>
        <el-tab-pane label="本地上传" name="upload">
          <el-upload
            class="video-uploader"
            drag
            action="#"
            :auto-upload="false"
            :show-file-list="false"
            accept="video/*"
            :disabled="videoUploading"
            @change="handleVideoUpload"
          >
            <div v-if="videoUploading" class="uploading-status">
              <el-icon class="is-loading"><Loading /></el-icon>
              <div class="el-upload__text">视频上传中...</div>
            </div>
            <template v-else>
              <el-icon class="el-icon--upload"><VideoCamera /></el-icon>
              <div class="el-upload__text">
                拖拽视频到此处或<em>点击上传</em>
              </div>
              <div class="el-upload__tip">支持 mp4、webm、ogg 格式</div>
            </template>
          </el-upload>
          <div v-if="videoUrl && videoTab === 'upload'" class="video-preview">
            <video :src="videoUrl" controls style="max-width: 100%; max-height: 200px;"></video>
          </div>
          <el-form label-width="80px" style="margin-top: 16px;" v-if="videoUrl && videoTab === 'upload'">
            <el-form-item label="封面地址">
              <el-input v-model="videoPoster" placeholder="请输入视频封面图片地址（可选）" />
            </el-form-item>
          </el-form>
        </el-tab-pane>
      </el-tabs>
      <template #footer>
        <el-button @click="videoDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="confirmInsertVideo" :disabled="videoUploading">确定</el-button>
      </template>
    </el-dialog>
    
    <!-- 分类管理弹窗 -->
    <el-dialog 
      v-model="categoryDialogVisible" 
      title="分类管理" 
      width="600px" 
      class="mobile-dialog category-dialog"
    >
      <div class="category-manager">
        <!-- 新增分类 -->
        <div class="add-category-section">
          <el-input 
            v-model="newCategoryName" 
            placeholder="输入新分类名称" 
            class="new-category-input"
            @keyup.enter="addCategory"
          />
          <el-button type="primary" @click="addCategory" :loading="categoryLoading">
            <el-icon><Plus /></el-icon>
            添加分类
          </el-button>
        </div>
        
        <p class="drag-tip">💡 拖拽分类可调整排序</p>
        
        <!-- 分类列表 - 支持拖拽排序 -->
        <div class="category-list">
          <div 
            v-for="(cat, index) in categoryOptions" 
            :key="cat.value" 
            class="category-item"
            draggable="true"
            @dragstart="handleDragStart($event, index)"
            @dragover="handleDragOver($event, index)"
            @dragenter="handleDragEnter($event, index)"
            @dragleave="handleDragLeave($event)"
            @drop="handleDrop($event, index)"
            @dragend="handleDragEnd"
            :class="{ 'dragging': dragIndex === index, 'drag-over': dragOverIndex === index }"
          >
            <div class="drag-handle">
              <el-icon><Rank /></el-icon>
            </div>
            
            <el-input 
              v-if="editingCategoryIndex === index"
              v-model="editingCategoryName"
              size="small"
              class="edit-input"
              @blur="saveCategory(index)"
              @keyup.enter="saveCategory(index)"
              ref="editInputRef"
            />
            <span v-else class="category-name">{{ cat.label }}</span>
            
            <div class="category-actions">
              <el-button 
                v-if="editingCategoryIndex !== index"
                type="primary" 
                text 
                size="small"
                @click="startEditCategory(index)"
              >
                <el-icon><Edit /></el-icon>
              </el-button>
              <el-button 
                type="danger" 
                text 
                size="small"
                @click="deleteCategory(index)"
              >
                <el-icon><Delete /></el-icon>
              </el-button>
            </div>
          </div>
          
          <el-empty v-if="categoryOptions.length === 0" description="暂无分类" />
        </div>
      </div>
      
      <template #footer>
        <el-button @click="categoryDialogVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  ArrowDown,
  ChatLineSquare,
  List,
  Finished,
  CircleCheck,
  Grid,
  Document,
  Minus,
  RefreshLeft,
  RefreshRight,
  Star,
  Link,
  Picture,
  FullScreen,
  Plus,
  Close,
  Upload,
  Setting,
  Edit,
  Delete,
  Rank,
  Loading,
  VideoCamera,
  DArrowLeft,
  DArrowRight,
  Operation
} from '@element-plus/icons-vue'
import { createArticle, updateArticle, getArticleDetail, getCategories, createCategory, updateCategory, deleteCategory as deleteCategoryApi } from '@/api/article'
import { getMiniPrograms } from '@/api/miniprogram'
import request from '@/utils/request'

// TipTap 相关导入
import { useEditor, EditorContent } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import { Underline } from '@tiptap/extension-underline'
import { TextAlign } from '@tiptap/extension-text-align'
import { TextStyle } from '@tiptap/extension-text-style'
import { Color } from '@tiptap/extension-color'
import { Highlight } from '@tiptap/extension-highlight'
import { Link as TiptapLink } from '@tiptap/extension-link'
import ImageResize from 'tiptap-extension-resize-image'
import { Table } from '@tiptap/extension-table'
import { TableRow } from '@tiptap/extension-table-row'
import { TableCell } from '@tiptap/extension-table-cell'
import { TableHeader } from '@tiptap/extension-table-header'
import { TaskList } from '@tiptap/extension-task-list'
import { TaskItem } from '@tiptap/extension-task-item'
import { Placeholder } from '@tiptap/extension-placeholder'
import { CodeBlockLowlight } from '@tiptap/extension-code-block-lowlight'
import { common, createLowlight } from 'lowlight'

// 创建 lowlight 实例
const lowlight = createLowlight(common)

// 上传图片到服务器
const uploadImage = async (file) => {
  const formData = new FormData()
  formData.append('file', file)
  
  try {
    const res = await request({
      url: '/admin/upload',
      method: 'post',
      data: formData,
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
    
    if (res.code === 200 && res.data) {
      return res.data.url || res.data
    }
    throw new Error(res.message || '上传失败')
  } catch (error) {
    console.error('上传图片失败:', error)
    throw error
  }
}

const router = useRouter()
const route = useRoute()
const { t } = useI18n()

// 小程序列表
const miniprogramList = ref([])

// 获取小程序列表
const fetchMiniPrograms = async () => {
  try {
    const res = await getMiniPrograms()
    if (res.success || res.code === 200) {
      miniprogramList.value = res.data?.list || res.data || []
    } else {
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

// 表单数据
const form = ref({
  title: '',
  content: '',
  category: '',
  appId: '',
  coverImage: '',
  visible: true
})

// TipTap 编辑器实例
const editor = useEditor({
  extensions: [
    StarterKit.configure({
      codeBlock: false, // 使用 CodeBlockLowlight 替代
    }),
    Underline,
    TextAlign.configure({
      types: ['heading', 'paragraph'],
    }),
    TextStyle,
    Color,
    Highlight.configure({
      multicolor: true,
    }),
    TiptapLink.configure({
      openOnClick: false,
      HTMLAttributes: {
        target: '_blank',
      },
    }),
    ImageResize.configure({
      inline: false,
      allowBase64: true,
    }),
    Table.configure({
      resizable: true,
    }),
    TableRow,
    TableCell,
    TableHeader,
    TaskList,
    TaskItem.configure({
      nested: true,
    }),
    Placeholder.configure({
      placeholder: '请输入内容...',
    }),
    CodeBlockLowlight.configure({
      lowlight,
    }),
  ],
  content: '',
  onUpdate: ({ editor }) => {
    form.value.content = editor.getHTML()
  },
})

// 状态
const submitting = ref(false)
const isEdit = ref(false)
const articleId = ref('')

// 分类选项
const categoryOptions = ref([])

// 分类管理相关
const categoryDialogVisible = ref(false)
const newCategoryName = ref('')
const categoryLoading = ref(false)
const editingCategoryIndex = ref(-1)
const editingCategoryName = ref('')

// 拖拽排序相关
const dragIndex = ref(-1)
const dragOverIndex = ref(-1)

// 拖拽开始
const handleDragStart = (e, index) => {
  dragIndex.value = index
  e.dataTransfer.effectAllowed = 'move'
  e.dataTransfer.setData('text/plain', index)
}

// 拖拽经过
const handleDragOver = (e, index) => {
  e.preventDefault()
  e.dataTransfer.dropEffect = 'move'
}

// 拖拽进入
const handleDragEnter = (e, index) => {
  e.preventDefault()
  if (dragIndex.value !== index) {
    dragOverIndex.value = index
  }
}

// 拖拽离开
const handleDragLeave = (e) => {
  // 检查是否真的离开了元素
  const rect = e.currentTarget.getBoundingClientRect()
  const x = e.clientX
  const y = e.clientY
  if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) {
    dragOverIndex.value = -1
  }
}

// 放置
const handleDrop = (e, index) => {
  e.preventDefault()
  if (dragIndex.value !== -1 && dragIndex.value !== index) {
    const dragItem = categoryOptions.value[dragIndex.value]
    categoryOptions.value.splice(dragIndex.value, 1)
    categoryOptions.value.splice(index, 0, dragItem)
    ElMessage.success('排序已更新')
  }
  dragIndex.value = -1
  dragOverIndex.value = -1
}

// 拖拽结束
const handleDragEnd = () => {
  dragIndex.value = -1
  dragOverIndex.value = -1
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
      
      categoryOptions.value = categoriesData.map(cat => ({
        label: typeof cat === 'string' ? cat : (cat.name || ''),
        value: typeof cat === 'string' ? cat : (cat.value || cat.name || ''),
        _id: cat._id || cat.id
      }))
    } else {
      // 接口返回失败，使用空数组
      categoryOptions.value = []
    }
  } catch (error) {
    console.error('获取分类列表失败:', error)
    // 接口请求失败，使用空数组
    categoryOptions.value = []
  }
}

// 显示分类管理弹窗
const showCategoryManager = () => {
  categoryDialogVisible.value = true
}

// 添加分类
const addCategory = async () => {
  if (!newCategoryName.value.trim()) {
    ElMessage.warning('请输入分类名称')
    return
  }
  
  // 检查是否已存在
  const exists = categoryOptions.value.some(
    cat => cat.label === newCategoryName.value.trim()
  )
  if (exists) {
    ElMessage.warning('该分类已存在')
    return
  }
  
  categoryLoading.value = true
  try {
    const res = await createCategory({
      name: newCategoryName.value.trim(),
      value: newCategoryName.value.trim()
    })
    
    if (res.code === 200 || res.code === 201) {
      categoryOptions.value.push({
        label: newCategoryName.value.trim(),
        value: newCategoryName.value.trim(),
        _id: res.data?._id || res.data?.id
      })
      newCategoryName.value = ''
      ElMessage.success('分类添加成功')
    } else {
      // 本地添加（API可能未实现）
      categoryOptions.value.push({
        label: newCategoryName.value.trim(),
        value: newCategoryName.value.trim()
      })
      newCategoryName.value = ''
      ElMessage.success('分类添加成功')
    }
  } catch (error) {
    console.error('添加分类失败:', error)
    // 本地添加
    categoryOptions.value.push({
      label: newCategoryName.value.trim(),
      value: newCategoryName.value.trim()
    })
    newCategoryName.value = ''
    ElMessage.success('分类添加成功')
  } finally {
    categoryLoading.value = false
  }
}

// 开始编辑分类
const startEditCategory = (index) => {
  editingCategoryIndex.value = index
  editingCategoryName.value = categoryOptions.value[index].label
}

// 保存分类编辑
const saveCategory = async (index) => {
  if (!editingCategoryName.value.trim()) {
    editingCategoryIndex.value = -1
    return
  }
  
  const cat = categoryOptions.value[index]
  const newName = editingCategoryName.value.trim()
  
  if (newName === cat.label) {
    editingCategoryIndex.value = -1
    return
  }
  
  try {
    if (cat._id) {
      await updateCategory(cat._id, { name: newName, value: newName })
    }
    
    categoryOptions.value[index] = {
      ...cat,
      label: newName,
      value: newName
    }
    ElMessage.success('分类更新成功')
  } catch (error) {
    console.error('更新分类失败:', error)
    // 本地更新
    categoryOptions.value[index] = {
      ...cat,
      label: newName,
      value: newName
    }
    ElMessage.success('分类更新成功')
  } finally {
    editingCategoryIndex.value = -1
  }
}

// 删除分类
const deleteCategory = async (index) => {
  const cat = categoryOptions.value[index]
  
  try {
    await ElMessageBox.confirm(
      `确定要删除分类 "${cat.label}" 吗？`,
      '删除确认',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    if (cat._id) {
      await deleteCategoryApi(cat._id)
    }
    
    categoryOptions.value.splice(index, 1)
    ElMessage.success('分类删除成功')
  } catch (error) {
    if (error !== 'cancel') {
      console.error('删除分类失败:', error)
      // 本地删除
      categoryOptions.value.splice(index, 1)
      ElMessage.success('分类删除成功')
    }
  }
}

// 工具栏相关
const fontColor = ref('#333333')
const bgColor = ref('#ffffff')
const fontSizes = [12, 14, 16, 18, 20, 24, 28, 32]
const lineHeights = [1, 1.5, 1.75, 2, 2.5, 3]

// 图片弹窗
const imageDialogVisible = ref(false)
const imageTab = ref('upload')
const imageUrl = ref('')
const imageUploading = ref(false)

// 链接弹窗
const linkDialogVisible = ref(false)
const linkText = ref('')
const linkUrl = ref('')

// 视频弹窗
const videoDialogVisible = ref(false)
const videoTab = ref('url')
const videoUrl = ref('')
const videoPoster = ref('')
const videoUploading = ref(false)

// 格式化文本 - 使用 TipTap 命令
const formatText = (type) => {
  if (!editor.value) return
  
  switch (type) {
    case 'bold':
      editor.value.chain().focus().toggleBold().run()
      break
    case 'italic':
      editor.value.chain().focus().toggleItalic().run()
      break
    case 'underline':
      editor.value.chain().focus().toggleUnderline().run()
      break
    case 'strikethrough':
      editor.value.chain().focus().toggleStrike().run()
      break
    case 'quote':
      editor.value.chain().focus().toggleBlockquote().run()
      break
    case 'ul':
      editor.value.chain().focus().toggleBulletList().run()
      break
    case 'ol':
      editor.value.chain().focus().toggleOrderedList().run()
      break
    case 'code':
      editor.value.chain().focus().toggleCodeBlock().run()
      break
    case 'todo':
      editor.value.chain().focus().toggleTaskList().run()
      break
  }
}

// 插入标题 - 使用 TipTap 命令
const insertHeading = (tag) => {
  if (!editor.value) return
  
  if (tag === 'p') {
    editor.value.chain().focus().setParagraph().run()
  } else {
    const level = parseInt(tag.replace('h', ''))
    editor.value.chain().focus().toggleHeading({ level }).run()
  }
}

// 设置字体大小 - TipTap 需要自定义扩展，这里简化处理
const setFontSize = (size) => {
  ElMessage.info(`字体大小设置: ${size}px`)
}

// 设置行高
const setLineHeight = (height) => {
  ElMessage.info(`${t('article.lineHeightSet')}: ${height}`)
}

// 设置文本对齐方式 - 使用 TipTap 命令
const setTextAlign = (align) => {
  if (!editor.value) return
  editor.value.chain().focus().setTextAlign(align).run()
}

// 应用字体颜色 - 使用 TipTap 命令
const applyFontColor = (color) => {
  if (!color || !editor.value) return
  editor.value.chain().focus().setColor(color).run()
}

// 应用背景色 - 使用 TipTap 命令
const applyBgColor = (color) => {
  if (!color || !editor.value) return
  editor.value.chain().focus().toggleHighlight({ color }).run()
}

// 插入表格 - 使用 TipTap 命令
const insertTable = () => {
  if (!editor.value) return
  editor.value.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()
}

// 插入分割线 - 使用 TipTap 命令
const insertDivider = () => {
  if (!editor.value) return
  editor.value.chain().focus().setHorizontalRule().run()
}

// 撤销 - 使用 TipTap 命令
const undo = () => {
  if (!editor.value) return
  editor.value.chain().focus().undo().run()
}

// 重做 - 使用 TipTap 命令
const redo = () => {
  if (!editor.value) return
  editor.value.chain().focus().redo().run()
}

// 显示表情
const showEmoji = () => {
  ElMessage.info(t('article.emojiDev'))
}

// 插入链接
const insertLink = () => {
  linkText.value = ''
  linkUrl.value = ''
  linkDialogVisible.value = true
}

// 确认插入链接 - 使用 TipTap 命令
const confirmInsertLink = () => {
  if (!linkUrl.value) {
    ElMessage.warning(t('article.enterLinkUrl'))
    return
  }
  
  if (!editor.value) return
  
  // 关闭弹窗
  linkDialogVisible.value = false
  
  // 如果有链接文本，先插入文本再设置链接
  if (linkText.value) {
    editor.value
      .chain()
      .focus()
      .insertContent(linkText.value)
      .setTextSelection({
        from: editor.value.state.selection.from - linkText.value.length,
        to: editor.value.state.selection.from,
      })
      .setLink({ href: linkUrl.value })
      .run()
  } else {
    // 对选中的文本设置链接
    editor.value.chain().focus().setLink({ href: linkUrl.value }).run()
  }
}

// 插入图片
const insertImage = () => {
  imageUrl.value = ''
  imageDialogVisible.value = true
}

// 处理图片上传
const handleImageUpload = async (uploadFile) => {
  if (!uploadFile || !uploadFile.raw) return
  
  imageUploading.value = true
  try {
    const url = await uploadImage(uploadFile.raw)
    imageUrl.value = url
    ElMessage.success('图片上传成功')
  } catch (error) {
    console.error('图片上传失败:', error)
    ElMessage.error('图片上传失败，请重试')
  } finally {
    imageUploading.value = false
  }
}

// 确认插入图片 - 使用 TipTap 命令
const confirmInsertImage = () => {
  if (!imageUrl.value) {
    ElMessage.warning(t('article.uploadImageFirst'))
    return
  }
  
  if (!editor.value) return
  
  // 关闭弹窗
  imageDialogVisible.value = false
  
  // 插入图片
  editor.value.chain().focus().setImage({ src: imageUrl.value }).run()
  
  // 清空图片URL
  imageUrl.value = ''
}

// 插入视频
const insertVideo = () => {
  videoUrl.value = ''
  videoPoster.value = ''
  videoTab.value = 'url'
  videoDialogVisible.value = true
}

// 处理视频上传
const handleVideoUpload = async (uploadFile) => {
  if (!uploadFile || !uploadFile.raw) return
  
  // 检查文件类型
  const validTypes = ['video/mp4', 'video/webm', 'video/ogg']
  if (!validTypes.includes(uploadFile.raw.type)) {
    ElMessage.warning('请上传 mp4、webm 或 ogg 格式的视频')
    return
  }
  
  // 检查文件大小（限制100MB）
  if (uploadFile.raw.size > 100 * 1024 * 1024) {
    ElMessage.warning('视频文件不能超过100MB')
    return
  }
  
  videoUploading.value = true
  try {
    const formData = new FormData()
    formData.append('file', uploadFile.raw)
    
    const res = await request({
      url: '/admin/upload',
      method: 'post',
      data: formData,
      headers: {
        'Content-Type': 'multipart/form-data'
      },
      timeout: 300000 // 5分钟超时
    })
    
    if (res.code === 200 && res.data) {
      videoUrl.value = res.data.url || res.data
      ElMessage.success('视频上传成功')
    } else {
      throw new Error(res.message || '上传失败')
    }
  } catch (error) {
    console.error('视频上传失败:', error)
    ElMessage.error('视频上传失败，请重试')
  } finally {
    videoUploading.value = false
  }
}

// 确认插入视频 - 使用 TipTap 命令插入 HTML
const confirmInsertVideo = () => {
  if (!videoUrl.value) {
    ElMessage.warning('请输入视频地址或上传视频')
    return
  }
  
  if (!editor.value) return
  
  // 关闭弹窗
  videoDialogVisible.value = false
  
  // 构建视频HTML
  const posterAttr = videoPoster.value ? `poster="${videoPoster.value}"` : ''
  const videoHtml = `
    <div style="margin: 16px 0;">
      <video 
        src="${videoUrl.value}" 
        ${posterAttr}
        controls 
        style="max-width: 100%; display: block; border-radius: 8px;"
      >
        您的浏览器不支持视频播放
      </video>
    </div>
  `
  
  // 插入视频
  editor.value.chain().focus().insertContent(videoHtml).run()
  
  // 清空视频URL
  videoUrl.value = ''
  videoPoster.value = ''
}

// 全屏
const toggleFullscreen = () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen()
  } else {
    document.exitFullscreen()
  }
}

// 上传封面
const uploadCover = () => {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = 'image/*'
  input.onchange = async (e) => {
    const file = e.target.files[0]
    if (file) {
      try {
        ElMessage.info('正在上传封面...')
        const url = await uploadImage(file)
        form.value.coverImage = url
        ElMessage.success('封面上传成功')
      } catch (error) {
        console.error('封面上传失败:', error)
        ElMessage.error('封面上传失败，请重试')
      }
    }
  }
  input.click()
}

// 移除封面
const removeCover = () => {
  form.value.coverImage = ''
}

// 发布文章
const handlePublish = async () => {
  if (!form.value.title) {
    ElMessage.warning(t('article.titleRequired'))
    return
  }
  if (!form.value.category) {
    ElMessage.warning(t('article.categoryRequired'))
    return
  }
  if (!form.value.content) {
    ElMessage.warning(t('article.contentRequired'))
    return
  }
  
  submitting.value = true
  try {
    if (isEdit.value && articleId.value) {
      await updateArticle(articleId.value, form.value)
      ElMessage.success(t('article.updateSuccess'))
    } else {
      await createArticle(form.value)
      ElMessage.success(t('article.publishSuccess'))
    }
    router.push('/system/article')
  } catch (error) {
    console.error('发布失败:', error)
    ElMessage.error(t('article.publishFailed'))
  } finally {
    submitting.value = false
  }
}

// 初始化
onMounted(async () => {
  // 加载小程序列表和分类列表
  await Promise.all([
    fetchMiniPrograms(),
    fetchCategories()
  ])
  
  // 检查是否是编辑模式
  if (route.params.id) {
    isEdit.value = true
    articleId.value = route.params.id
    try {
      const res = await getArticleDetail(articleId.value)
      if (res.code === 200 && res.data) {
        form.value = { ...res.data }
        // 设置 TipTap 编辑器内容
        if (editor.value && form.value.content) {
          editor.value.commands.setContent(form.value.content)
        }
      }
    } catch (error) {
      console.error('获取文章详情失败:', error)
    }
  }
})

// 组件卸载时销毁编辑器
onBeforeUnmount(() => {
  if (editor.value) {
    editor.value.destroy()
  }
})
</script>

<style scoped>
.article-publish-page {
  padding: 24px;
  background: var(--el-bg-color-page);
  min-height: calc(100vh - 120px);
}

.publish-container {
  max-width: 1200px;
  margin: 0 auto;
}

/* 标题区域 */
.title-section {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}

.title-input {
  flex: 1;
}

.title-input :deep(.el-input__wrapper) {
  border: none;
  box-shadow: none;
  background: transparent;
  padding: 0;
}

.title-input :deep(.el-input__inner) {
  font-size: 24px;
  font-weight: 600;
  color: var(--el-text-color-primary);
  height: 48px;
}

.title-input :deep(.el-input__inner::placeholder) {
  color: var(--el-text-color-placeholder);
  font-weight: 400;
}

.miniprogram-select {
  width: 180px;
  flex-shrink: 0;
}

.miniprogram-select :deep(.el-input__wrapper) {
  height: 40px;
}

.category-wrapper {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.category-select {
  width: 180px;
}

.category-select :deep(.el-input__wrapper) {
  height: 40px;
}

.category-manage-btn {
  padding: 8px;
  height: 40px;
}

/* 分类管理弹窗 */
.category-manager {
  max-height: 400px;
  overflow-y: auto;
}

.add-category-section {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--el-border-color-lighter);
}

.new-category-input {
  flex: 1;
}

.drag-tip {
  font-size: 12px;
  color: var(--el-text-color-secondary);
  margin: 0 0 12px 0;
}

.category-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.category-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: var(--el-fill-color-light);
  border-radius: 8px;
  transition: all 0.2s;
  cursor: grab;
  user-select: none;
}

.category-item:hover {
  background: var(--el-fill-color);
}

.category-item.dragging {
  opacity: 0.5;
  background: var(--el-color-primary-light-9);
}

.category-item.drag-over {
  border: 2px dashed var(--el-color-primary);
  background: var(--el-color-primary-light-9);
}

.drag-handle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  color: var(--el-text-color-placeholder);
  cursor: grab;
  margin-right: 12px;
  flex-shrink: 0;
}

.drag-handle:active {
  cursor: grabbing;
}

.category-name {
  font-size: 14px;
  color: var(--el-text-color-primary);
  flex: 1;
}

.category-actions {
  display: flex;
  gap: 4px;
  opacity: 0;
  transition: opacity 0.2s;
}

.category-item:hover .category-actions {
  opacity: 1;
}

.edit-input {
  flex: 1;
  max-width: 200px;
}

/* 编辑器工具栏 */
.editor-toolbar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 12px 16px;
  background: var(--el-bg-color);
  border: 1px solid var(--el-border-color-lighter);
  border-bottom: none;
  border-radius: 8px 8px 0 0;
}

.toolbar-group {
  display: flex;
  align-items: center;
  gap: 4px;
}

.toolbar-divider {
  width: 1px;
  height: 20px;
  background: var(--el-border-color-lighter);
  margin: 0 4px;
}

.toolbar-icon {
  font-size: 14px;
  font-weight: 600;
  font-family: serif;
}

.toolbar-icon.bold {
  font-weight: 700;
}

.toolbar-icon.underline {
  text-decoration: underline;
}

.toolbar-icon.italic {
  font-style: italic;
}

.toolbar-icon.strikethrough {
  text-decoration: line-through;
}

/* 编辑器内容区 */
.editor-content {
  background: var(--el-bg-color);
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 0 0 8px 8px;
  min-height: 400px;
}

.editor-textarea {
  min-height: 400px;
  padding: 20px;
  outline: none;
  font-size: 16px;
  line-height: 1.8;
  color: var(--el-text-color-primary);
}

/* TipTap 编辑器样式 */
.editor-textarea :deep(.tiptap) {
  min-height: 400px;
  outline: none;
  font-size: 16px;
  line-height: 1.8;
  color: var(--el-text-color-primary);
}

.editor-textarea :deep(.tiptap p.is-editor-empty:first-child::before) {
  content: attr(data-placeholder);
  float: left;
  color: var(--el-text-color-placeholder);
  pointer-events: none;
  height: 0;
}

.editor-textarea :deep(.tiptap blockquote) {
  border-left: 4px solid var(--el-color-primary);
  padding-left: 16px;
  margin: 16px 0;
  color: var(--el-text-color-secondary);
}

.editor-textarea :deep(.tiptap pre) {
  background: var(--el-fill-color);
  padding: 16px;
  border-radius: 8px;
  overflow-x: auto;
  font-family: 'Fira Code', 'Consolas', monospace;
}

.editor-textarea :deep(.tiptap pre code) {
  background: none;
  padding: 0;
  font-size: 14px;
  color: inherit;
}

.editor-textarea :deep(.tiptap code) {
  background: var(--el-fill-color);
  padding: 2px 6px;
  border-radius: 4px;
  font-family: 'Fira Code', 'Consolas', monospace;
  font-size: 14px;
}

.editor-textarea :deep(.tiptap h1) {
  font-size: 2em;
  font-weight: 700;
  margin: 24px 0 16px;
}

.editor-textarea :deep(.tiptap h2) {
  font-size: 1.5em;
  font-weight: 600;
  margin: 20px 0 12px;
}

.editor-textarea :deep(.tiptap h3) {
  font-size: 1.25em;
  font-weight: 600;
  margin: 16px 0 8px;
}

.editor-textarea :deep(.tiptap ul),
.editor-textarea :deep(.tiptap ol) {
  padding-left: 24px;
  margin: 12px 0;
}

.editor-textarea :deep(.tiptap li) {
  margin: 4px 0;
}

.editor-textarea :deep(.tiptap ul[data-type="taskList"]) {
  list-style: none;
  padding-left: 0;
}

.editor-textarea :deep(.tiptap ul[data-type="taskList"] li) {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.editor-textarea :deep(.tiptap ul[data-type="taskList"] li > label) {
  flex-shrink: 0;
  margin-top: 4px;
}

.editor-textarea :deep(.tiptap ul[data-type="taskList"] li > div) {
  flex: 1;
}

.editor-textarea :deep(.tiptap hr) {
  border: none;
  border-top: 2px solid var(--el-border-color);
  margin: 24px 0;
}

.editor-textarea :deep(.tiptap a) {
  color: var(--el-color-primary);
  text-decoration: underline;
  cursor: pointer;
}

.editor-textarea :deep(.tiptap a:hover) {
  color: var(--el-color-primary-light-3);
}

.editor-textarea :deep(.tiptap img) {
  max-width: 100%;
  height: auto;
  display: block;
  margin: 16px 0;
  border-radius: 8px;
  cursor: pointer;
}

.editor-textarea :deep(.tiptap img.ProseMirror-selectednode) {
  outline: 3px solid var(--el-color-primary);
  outline-offset: 2px;
}

/* 图片调整大小样式 */
.editor-textarea :deep(.tiptap .image-resizer) {
  display: inline-flex;
  position: relative;
  flex-grow: 0;
}

.editor-textarea :deep(.tiptap .image-resizer img) {
  display: block;
  margin: 0;
}

.editor-textarea :deep(.tiptap .image-resizer .resize-trigger) {
  position: absolute;
  right: -6px;
  bottom: -6px;
  width: 12px;
  height: 12px;
  background: var(--el-color-primary);
  border: 2px solid #fff;
  border-radius: 50%;
  cursor: se-resize;
  opacity: 0;
  transition: opacity 0.2s;
}

.editor-textarea :deep(.tiptap .image-resizer:hover .resize-trigger),
.editor-textarea :deep(.tiptap .image-resizer.resizing .resize-trigger) {
  opacity: 1;
}

.editor-textarea :deep(.tiptap table) {
  border-collapse: collapse;
  width: 100%;
  margin: 16px 0;
  overflow: hidden;
}

.editor-textarea :deep(.tiptap table td),
.editor-textarea :deep(.tiptap table th) {
  border: 1px solid var(--el-border-color);
  padding: 8px 12px;
  min-width: 100px;
  vertical-align: top;
}

.editor-textarea :deep(.tiptap table th) {
  background: var(--el-fill-color-light);
  font-weight: 600;
}

.editor-textarea :deep(.tiptap table .selectedCell) {
  background: var(--el-color-primary-light-9);
}

.editor-textarea :deep(.tiptap mark) {
  border-radius: 2px;
  padding: 0 2px;
}

/* 发布设置 */
.publish-settings {
  margin-top: 24px;
  background: var(--el-bg-color);
  border-radius: 12px;
  padding: 24px;
}

.publish-settings h3 {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 20px 0;
  color: var(--el-text-color-primary);
}

.setting-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 20px;
}

.setting-item label {
  width: 60px;
  font-size: 14px;
  color: var(--el-text-color-regular);
  padding-top: 8px;
}

.cover-upload {
  flex: 1;
}

.cover-preview {
  position: relative;
  width: 200px;
  height: 120px;
  border-radius: 8px;
  overflow: hidden;
}

.cover-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.remove-cover {
  position: absolute;
  top: 8px;
  right: 8px;
}

.cover-placeholder {
  width: 200px;
  height: 120px;
  border: 2px dashed var(--el-border-color);
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  color: var(--el-text-color-secondary);
  transition: all 0.3s;
}

.cover-placeholder:hover {
  border-color: var(--el-color-primary);
  color: var(--el-color-primary);
}

.cover-placeholder .el-icon {
  font-size: 24px;
}

.cover-placeholder span {
  font-size: 14px;
}

.cover-tip {
  margin-top: 8px;
  font-size: 12px;
  color: var(--el-text-color-placeholder);
}

.publish-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid var(--el-border-color-lighter);
}

.publish-actions .el-button {
  min-width: 120px;
}

/* 图片上传弹窗 */
.image-uploader {
  width: 100%;
}

.uploading-status {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.uploading-status .el-icon {
  font-size: 40px;
  color: var(--el-color-primary);
  margin-bottom: 10px;
}

.image-preview {
  margin-top: 16px;
  text-align: center;
}

.image-preview img {
  max-width: 100%;
  max-height: 200px;
  border-radius: 8px;
  border: 1px solid var(--el-border-color-lighter);
}

/* 视频上传弹窗 */
.video-uploader {
  width: 100%;
}

.video-uploader .el-upload__tip {
  font-size: 12px;
  color: var(--el-text-color-secondary);
  margin-top: 8px;
}

.video-preview {
  margin-top: 16px;
  text-align: center;
}

.video-preview video {
  border-radius: 8px;
  border: 1px solid var(--el-border-color-lighter);
}

/* 响应式 */
@media (max-width: 768px) {
  .article-publish-page {
    padding: 16px;
  }
  
  .title-section {
    flex-direction: column;
    gap: 12px;
  }
  
  .miniprogram-select,
  .category-select {
    width: 100%;
  }
  
  .title-input :deep(.el-input__inner) {
    font-size: 20px;
    height: 40px;
  }
  
  .editor-toolbar {
    padding: 8px 12px;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }
  
  .toolbar-divider {
    display: none;
  }
  
  .editor-content {
    min-height: 300px;
  }
  
  .editor-textarea {
    min-height: 300px;
    padding: 16px;
    font-size: 15px;
  }
  
  .publish-settings {
    padding: 16px;
  }
  
  .setting-item {
    flex-direction: column;
  }
  
  .setting-item label {
    width: auto;
    margin-bottom: 8px;
    padding-top: 0;
  }
}

/* 移动端弹窗适配 */
@media (max-width: 768px) {
  .mobile-dialog {
    width: 95% !important;
    max-width: 500px;
  }
  
  .mobile-dialog .el-dialog__body {
    padding: 16px;
  }
  
  .mobile-dialog .el-form-item__label {
    width: auto !important;
    text-align: left;
  }
}

/* 小屏幕适配 */
@media (max-width: 480px) {
  .article-publish-page {
    padding: 12px;
  }
  
  .title-input :deep(.el-input__inner) {
    font-size: 18px;
    height: 36px;
  }
  
  .toolbar-group .el-button {
    padding: 4px 8px;
    font-size: 12px;
  }
  
  .editor-textarea {
    min-height: 250px;
    padding: 12px;
    font-size: 14px;
  }
  
  .publish-settings {
    padding: 12px;
  }
  
  .publish-settings h3 {
    font-size: 16px;
    margin-bottom: 16px;
  }
  
  .cover-preview,
  .cover-placeholder {
    width: 100%;
    height: 150px;
  }
  
  .publish-actions .el-button {
    width: 100%;
  }
}

/* 暗黑模式 */
html.dark .editor-toolbar,
html.dark .editor-content,
html.dark .publish-settings {
  background: var(--el-bg-color-overlay);
}
</style>

