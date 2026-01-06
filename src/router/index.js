import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '../layout/MainLayout.vue'
import Login from '../views/Login.vue'
import Dashboard from '../views/Dashboard.vue'
import Dishes from '../views/Dishes.vue'
import Introduction from '../views/Introduction.vue'
import ArticleList from '../views/ArticleList.vue'
import ArticleDetail from '../views/ArticleDetail.vue'
import ArticlePublish from '../views/ArticlePublish.vue'
import MiniPrograms from '../views/MiniPrograms.vue'

const routes = [
  {
    path: '/',
    name: 'Introduction',
    component: Introduction
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/system',
    component: MainLayout,
    redirect: '/system/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: Dashboard
      },
      {
        path: 'dishes',
        name: 'Dishes',
        component: Dishes
      },
      {
        path: 'miniprograms',
        name: 'MiniPrograms',
        component: MiniPrograms,
        meta: { title: '小程序管理' }
      },
      {
        path: 'article',
        name: 'ArticleList',
        component: ArticleList,
        meta: { title: '文章列表' }
      },
      {
        path: 'article/publish',
        name: 'ArticlePublish',
        component: ArticlePublish,
        meta: { title: '文章发布' }
      },
      {
        path: 'article/edit/:id',
        name: 'ArticleEdit',
        component: ArticlePublish,
        meta: { title: '编辑文章' }
      },
      {
        path: 'article/:id',
        name: 'ArticleDetail',
        component: ArticleDetail,
        meta: { title: '文章详情' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})
router.onError((error, to) => {
  console.error('路由错误详情:', {
    error: error.toString(),
    errorName: error.name,
    errorMessage: error.message,
    toPath: to.path,
    fromPath: router.currentRoute.value.path
  })
  
  // 如果是组件加载失败
  if (error.message.includes('Failed to fetch dynamically imported module')) {
    console.error('组件加载失败，路径可能错误')
    
    // 尝试重定向到首页
    if (to.path !== '/system/dashboard') {
      router.replace('/system/dashboard').catch(() => {
        // 如果重定向也失败，刷新页面
        window.location.href = '/'
      })
    }
  }
})
export default router
