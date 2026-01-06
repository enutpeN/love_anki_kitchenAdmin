/**
 * 菜品管理 API
 * 对应后端 /api/v1/admin/dishes 路由
 */
import request from '@/utils/request';

/**
 * 获取菜品列表（分页+筛选）
 * @param {Object} params - 查询参数
 * @param {number} params.page - 页码
 * @param {number} params.pageSize - 每页数量
 * @param {string} params.name - 菜品名称（模糊搜索）
 * @param {string} params.categoryId - 分类ID
 * @param {number} params.spiceLevel - 辣度等级
 * @param {string} params.flavor - 口味
 */
export function getDishes(params) {
    console.log('[API] 获取菜品列表', params);
    return request({
        url: '/admin/dishes',
        method: 'get',
        params
    });
}

/**
 * 新增菜品
 * @param {Object} data - 菜品数据
 */
export function createDish(data) {
    console.log('[API] 新增菜品', data);
    return request({
        url: '/admin/dishes',
        method: 'post',
        data
    });
}

/**
 * 更新菜品
 * @param {string} id - 菜品 MongoDB _id
 * @param {Object} data - 更新数据
 */
export function updateDish(id, data) {
    console.log('[API] 更新菜品', id, data);
    return request({
        url: `/admin/dishes/${id}`,
        method: 'put',
        data
    });
}

/**
 * 删除菜品
 * @param {string} id - 菜品 MongoDB _id
 */
export function deleteDishApi(id) {
    console.log('[API] 删除菜品', id);
    return request({
        url: `/admin/dishes/${id}`,
        method: 'delete'
    });
}

/**
 * 批量更新菜品
 * @param {string[]} ids - 菜品 _id 数组
 * @param {Object} updateData - 更新数据
 */
export function batchUpdateDishes(ids, updateData) {
    console.log('[API] 批量更新菜品', ids, updateData);
    return request({
        url: '/admin/dishes/batch-update',
        method: 'put',
        data: { ids, updateData }
    });
}

/**
 * 批量删除菜品
 * @param {string[]} ids - 菜品 _id 数组
 */
export function batchDeleteDishes(ids) {
    console.log('[API] 批量删除菜品', ids);
    return request({
        url: '/admin/dishes/batch',
        method: 'delete',
        data: { ids }
    });
}
