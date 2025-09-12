import request from '@/utils/request'
// 获取动态
export function getDynamicState(params) {
  return request({
    url: `/api/sop/log/list`,
    method: 'get',
    needToken: true,
    params
  })
}
