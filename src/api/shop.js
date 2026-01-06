/**
 * 店铺管理 API
 * 对应后端 /api/v1/admin/shop 路由
 */
import request from '@/utils/request';

/**
 * 获取店铺信息
 */
export function getShopInfo() {
    console.log('[API] 获取店铺信息');
    return request({
        url: '/admin/shop/info',
        method: 'get'
    });
}

/**
 * 更新店铺信息
 * @param {Object} data - 店铺数据
 * @param {string} data.name - 店铺名称
 * @param {string} data.address - 店铺地址
 * @param {string} data.logo - 店铺 logo URL
 * @param {Array} data.carouselImages - 轮播图数组 [{ imgUrl, text }]
 */
export function updateShopInfo(data) {
    console.log('[API] 更新店铺信息', data);
    return request({
        url: '/admin/shop/info',
        method: 'put',
        data
    });
}

/**
 * 获取每日推荐图片
 */
export function getDailyRecommend() {
    console.log('[API] 获取每日推荐');
    return request({
        url: '/admin/shop/daily-recommend',
        method: 'get'
    });
}

/**
 * 更新每日推荐图片
 * @param {string[]} images - 图片 URL 数组
 */
export function updateDailyRecommend(images) {
    console.log('[API] 更新每日推荐', images);
    return request({
        url: '/admin/shop/daily-recommend',
        method: 'put',
        data: { images }
    });
}
