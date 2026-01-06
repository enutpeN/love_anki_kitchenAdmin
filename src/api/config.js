/**
 * 配置管理 API
 * 对应后端 /api/v1/admin/categories 路由（分类、辣度、口味）
 */
import request from '@/utils/request';

// ========== 分类管理 ==========

/**
 * 获取所有分类
 */
export function getCategories() {
    console.log('[API] 获取分类列表');
    return request({
        url: '/admin/categories',
        method: 'get'
    });
}

/**
 * 批量保存分类
 * @param {Array} categories - 分类数组 [{ label, value }]
 */
export function batchSaveCategories(categories) {
    console.log('[API] 批量保存分类', categories);
    return request({
        url: '/admin/categories/batch',
        method: 'put',
        data: { categories }
    });
}

// ========== 辣度管理 ==========

/**
 * 获取所有辣度等级
 */
export function getSpiceLevels() {
    console.log('[API] 获取辣度等级');
    return request({
        url: '/admin/categories/spice-levels',
        method: 'get'
    });
}

/**
 * 批量保存辣度等级
 * @param {Array} spiceLevels - 辣度数组 [{ label, value }]
 */
export function batchSaveSpiceLevels(spiceLevels) {
    console.log('[API] 批量保存辣度', spiceLevels);
    return request({
        url: '/admin/categories/spice-levels/batch',
        method: 'put',
        data: { spiceLevels }
    });
}

// ========== 口味管理 ==========

/**
 * 获取所有口味
 */
export function getFlavors() {
    console.log('[API] 获取口味列表');
    return request({
        url: '/admin/categories/flavors',
        method: 'get'
    });
}

/**
 * 批量保存口味
 * @param {Array} flavors - 口味数组 [{ label, value }]
 */
export function batchSaveFlavors(flavors) {
    console.log('[API] 批量保存口味', flavors);
    return request({
        url: '/admin/categories/flavors/batch',
        method: 'put',
        data: { flavors }
    });
}
