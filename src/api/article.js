/**
 * 文章管理 API
 * 对应后端 /api/v1/articles 路由
 */
import request from '@/utils/request';

/**
 * 获取文章列表（分页+筛选）
 * @param {Object} params - 查询参数
 * @param {number} params.page - 页码
 * @param {number} params.pageSize - 每页数量
 * @param {string} params.keyword - 关键词搜索
 * @param {string} params.category - 分类筛选
 * @param {string} params.year - 年份筛选
 */
export function getArticles(params) {
    console.log('[API] 获取文章列表', params);
    return request({
        url: '/articles',
        method: 'get',
        params
    });
}

/**
 * 获取文章详情
 * @param {string} id - 文章ID
 */
export function getArticleDetail(id) {
    console.log('[API] 获取文章详情', id);
    return request({
        url: `/articles/${id}`,
        method: 'get'
    });
}

/**
 * 获取分类列表
 */
export function getCategories() {
    console.log('[API] 获取分类列表');
    return request({
        url: '/articles/categories',
        method: 'get'
    });
}

/**
 * 新增文章
 * @param {Object} data - 文章数据
 * @param {string} data.title - 标题
 * @param {string} data.content - 内容
 * @param {string} data.category - 分类
 * @param {string} data.coverImage - 封面图
 * @param {boolean} data.visible - 是否可见
 */
export function createArticle(data) {
    console.log('[API] 新增文章', data);
    return request({
        url: '/articles',
        method: 'post',
        data
    });
}

/**
 * 更新文章
 * @param {string} id - 文章ID
 * @param {Object} data - 更新数据
 */
export function updateArticle(id, data) {
    console.log('[API] 更新文章', id, data);
    return request({
        url: `/articles/${id}`,
        method: 'put',
        data
    });
}

/**
 * 删除文章
 * @param {string} id - 文章ID
 */
export function deleteArticle(id) {
    console.log('[API] 删除文章', id);
    return request({
        url: `/articles/${id}`,
        method: 'delete'
    });
}

/**
 * 点赞/取消点赞
 * @param {string} id - 文章ID
 */
export function toggleLike(id) {
    console.log('[API] 点赞/取消点赞', id);
    return request({
        url: `/articles/${id}/like`,
        method: 'post'
    });
}

/**
 * 创建分类
 * @param {Object} data - 分类数据
 * @param {string} data.name - 分类名称
 * @param {string} data.value - 分类值
 */
export function createCategory(data) {
    console.log('[API] 创建分类', data);
    return request({
        url: '/articles/categories',
        method: 'post',
        data
    });
}

/**
 * 更新分类
 * @param {string} id - 分类ID
 * @param {Object} data - 更新数据
 */
export function updateCategory(id, data) {
    console.log('[API] 更新分类', id, data);
    return request({
        url: `/articles/categories/${id}`,
        method: 'put',
        data
    });
}

/**
 * 删除分类
 * @param {string} id - 分类ID
 */
export function deleteCategory(id) {
    console.log('[API] 删除分类', id);
    return request({
        url: `/articles/categories/${id}`,
        method: 'delete'
    });
}

