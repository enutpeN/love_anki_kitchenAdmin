/**
 * Axios 请求实例封装
 * 配置 baseURL、超时、拦截器
 */
import axios from 'axios';
import { ElMessage } from 'element-plus';

// 获取当前主机 IP（避免使用 localhost 被代理接管）
const getBaseURL = () => {
    // 开发环境使用代理，避免CORS问题
    // Vite 使用 import.meta.env.MODE 而不是 process.env.NODE_ENV
    if (import.meta.env.DEV) {
        return '/api';
    }
    
    // 生产环境使用环境变量或默认后端地址
    return import.meta.env.VITE_API_BASE_URL || 'https://www.seaforanki1314.online/api/v1';
};

/**
 * 创建 axios 实例
 */
const request = axios.create({
    baseURL: getBaseURL(),
    timeout: 15000,
    withCredentials: true,  // 允许跨域携带凭证
    headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest'
    }
});

/**
 * 请求拦截器
 * 自动添加 Authorization token 和管理员密钥
 */
request.interceptors.request.use(
    (config) => {
        // 从 localStorage 获取 token
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        
        // 添加管理员密钥用于后台API认证
        // 生产环境应使用更安全的认证方式
        const adminKey = localStorage.getItem('adminKey') || 'ki-admin-secret-2024';
        config.headers['X-Admin-Key'] = adminKey;
        
        console.log(`[Request] ${config.method?.toUpperCase()} ${config.url}`, config.params || config.data);
        return config;
    },
    (error) => {
        console.error('[Request Error]', error);
        return Promise.reject(error);
    }
);

/**
 * 响应拦截器
 * 处理后端返回的 { success: true, data: {...} } 结构
 */
request.interceptors.response.use(
    (response) => {
        const res = response.data;
        console.log(`[Response] ${response.config.url}`, res);

        // 后端返回 { success, data, message } 结构
        if (res.success !== undefined) {
            if (res.success) {
                return res; // 返回完整响应，让调用方处理 data
            } else {
                ElMessage.error(res.message || '请求失败');
                return Promise.reject(new Error(res.message || '请求失败'));
            }
        }

        // 兼容直接返回数据的情况
        return res;
    },
    (error) => {
        console.error('[Response Error]', error);
        const message = error.response?.data?.message || error.message || '网络错误';
        ElMessage.error(message);
        return Promise.reject(error);
    }
);

export default request;
