/**
 * 上传 API
 * 对应后端: POST /api/v1/admin/upload
 */
import request from '@/utils/request';

/**
 * 上传单张图片
 * @param {File} file
 */
export function uploadImage(file) {
  const formData = new FormData();
  formData.append('file', file);

  return request({
    url: '/admin/upload',
    method: 'post',
    data: formData,
    // 让浏览器自动设置 multipart boundary
    headers: { 'Content-Type': 'multipart/form-data' },
    timeout: 60000
  });
}

