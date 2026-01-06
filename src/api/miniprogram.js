/**
 * 小程序管理 API
 * 对应后端 /api/v1/miniprograms 路由
 */
import request from '@/utils/request';

/**
 * 获取小程序列表
 * @param {Object} params - 查询参数
 */
export function getMiniPrograms(params) {
    console.log('[API] 获取小程序列表', params);
    return request({
        url: '/miniprograms',
        method: 'get',
        params
    });
}

/**
 * 获取小程序详情
 * @param {string} id - 小程序ID
 */
export function getMiniProgramDetail(id) {
    console.log('[API] 获取小程序详情', id);
    return request({
        url: `/miniprograms/${id}`,
        method: 'get'
    });
}

/**
 * 新增小程序
 * @param {Object} data - 小程序数据
 */
export function createMiniProgram(data) {
    console.log('[API] 新增小程序', data);
    return request({
        url: '/miniprograms',
        method: 'post',
        data
    });
}

/**
 * 更新小程序
 * @param {string} id - 小程序ID
 * @param {Object} data - 更新数据
 */
export function updateMiniProgram(id, data) {
    console.log('[API] 更新小程序', id, data);
    return request({
        url: `/miniprograms/${id}`,
        method: 'put',
        data
    });
}

/**
 * 删除小程序
 * @param {string} id - 小程序ID
 */
export function deleteMiniProgram(id) {
    console.log('[API] 删除小程序', id);
    return request({
        url: `/miniprograms/${id}`,
        method: 'delete'
    });
}

