/**
 * 宠物管理 API
 * 对应后端 /api/v1/admin/pets 路由
 */
import request from '@/utils/request';

/**
 * 获取宠物详情（根据 openid 和宠物 id）
 * 如果是第一次访问（数据库中没有记录），后端会返回默认信息
 * @param {string} openid - 用户 openid
 * @param {string} petId - 宠物 ID（可选，不传则获取该用户的默认宠物）
 * @returns {Promise} 返回宠物详情，包含以下字段：
 * {
 *   _id: '宠物ID',
 *   openid: '用户openid',
 *   name: '宠物名称（默认：我的宠物）',
 *   gender: '性别（默认：male）',
 *   age: '年龄（默认：0）',
 *   birthday: '生日（默认：当前日期）',
 *   breed: '品种（默认：未知品种）',
 *   address: '地址（默认：未设置地址）',
 *   mainPhoto: '主图片URL（默认头像）',
 *   photos: '图片数组（默认包含一张默认图片）',
 *   summary: '简介（默认：这是一只可爱的宠物）',
 *   ownerName: '主人姓名（默认：宠物主人）',
 *   ownerAvatar: '主人头像URL（默认头像）',
 *   ownerPhone: '主人电话（默认：未设置）',
 *   ownerWechat: '主人微信号（默认：未设置）',
 *   ownerRole: '主人关系昵称（默认：Owner）',
 *   isDefault: true/false // 标识是否为默认数据
 * }
 */
export function getPetInfo(openid, petId = null) {
    console.log('[API] 获取宠物详情', { openid, petId });
    return request({
        url: '/admin/pets/info',
        method: 'get',
        params: {
            openid,
            petId
        }
    });
}

/**
 * 更新宠物信息（根据 openid 和宠物 id）
 * 如果是第一次保存，会创建新记录；否则更新现有记录
 * @param {string} openid - 用户 openid
 * @param {string} petId - 宠物 ID（可选，不传则创建新宠物）
 * @param {Object} data - 宠物数据
 * @param {string} data.name - 宠物名称
 * @param {string} data.gender - 性别 (male/female)
 * @param {number} data.age - 年龄（年）
 * @param {string} data.birthday - 生日 (YYYY-MM-DD)
 * @param {string} data.breed - 品种
 * @param {string} data.address - 地址
 * @param {string} data.mainPhoto - 主图片URL
 * @param {string[]} data.photos - 图片数组
 * @param {string} data.summary - 简介
 * @param {string} data.ownerName - 主人姓名
 * @param {string} data.ownerAvatar - 主人头像URL
 * @param {string} data.ownerPhone - 主人电话
 * @param {string} data.ownerWechat - 主人微信号
 * @param {string} data.ownerRole - 主人关系昵称
 * @returns {Promise} 返回更新后的宠物信息
 */
export function updatePetInfo(openid, petId = null, data) {
    console.log('[API] 更新宠物信息', { openid, petId, data });
    return request({
        url: '/admin/pets/info',
        method: 'put',
        data: {
            openid,
            petId,
            ...data
        }
    });
}

/**
 * 上传宠物图片
 * @param {File} file - 图片文件
 * @param {string} type - 图片类型 (pet/owner)
 * @returns {Promise} 返回图片URL
 */
export function uploadPetImage(file, type = 'pet') {
    console.log('[API] 上传宠物图片', file, type);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);
    
    return request({
        url: '/admin/pets/upload',
        method: 'post',
        data: formData,
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    });
}

