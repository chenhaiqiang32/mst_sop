import { param } from '@/utils'
import request from '@/utils/request'
// 星标流程
export function getMainStarSop(params) {
  return request({
    url: `/api/sop/main/star/sop`,
    method: 'get',
    needToken: true,
    params
  })
}
// 最近七天
export function getRecentlySevenSop(params) {
  return request({
    url: `/api/sop/main/week`,
    method: 'get',
    needToken: true,
    params
  })
}

// 从最近7天列表中移除
export function removeSopByLastWeek(params) {
  return request({
    url: `/api/sop/view/ignore`,
    method: 'delete',
    needToken: true,
    params
  })
}

export function batchRemoveSopByLastWeek(data) {
  return request({
    url: `/api/sop/view/ignore/batch`,
    method: 'post',
    needToken: true,
    data
  })
}
