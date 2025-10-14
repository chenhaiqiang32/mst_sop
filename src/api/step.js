import request from '@/utils/request'
// 获取节点
export function getNode(params) {
  return request({
    url: `/api/sop/step/${params.id}`,
    method: 'get',
    needToken: true
  })
}
// 节点新增
export function addNode(data) {
  return request({
    url: '/api/sop/step',
    method: 'post',
    needToken: true,
    data
  })
}
// 删除节点
export function delNode(data) {
  return request({
    url: `/api/sop/step/delete/${data.id}`,
    method: 'post',
    needToken: true
  });
}
// 复制节点
export function copyNode(data) {
  return request({
    url: `/api/sop/step/copy/v1`,
    method: 'post',
    needToken: true,
    data
  })
}
// 变更节点
export function updateNode(data) {
  return request({
    url: `/api/sop/step/${data.id}`,
    method: 'put',
    needToken: true,
    data: data.data
  })
}
// 节点转换
export function transformNode(data) {
  return request({
    url: `/api/sop/step/convert`,
    method: 'post',
    needToken: true,
    data
  })
}
// 自动保存接口
export function autoSave(data) {
  return request({
    url: `/api/sop/step/auto`,
    method: 'put',
    needToken: true,
    data: data.data
  })
}
