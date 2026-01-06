import request from '../utils/request'

// 获取后台仪表盘数据
export function getDashboardStats() {
  return request({
    url: '/admin/dashboard/stats',
    method: 'get'
  })
}

