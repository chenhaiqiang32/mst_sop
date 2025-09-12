import { param } from '@/utils'
import request from '@/utils/request'
// 新增文件夹
export function createDirData(data) {
  return request({
    url: `/api/sop/dir/create`,
    method: 'post',
    needToken: true,
    data
  })
}
// 编辑文件夹
export function editDirData(data) {
  return request({
    url: `/api/sop/dir/edit`,
    method: 'put',
    needToken: true,
    data
  })
}
// 文件夹树结构数据接口
export function getDirTreeData(params) {
  return request({
    url: `/api/sop/dir/tree`,
    method: 'get',
    needToken: true
  })
}
// 当前目录下文件夹列表
export function getCurrentDirList(params) {
  return request({
    url: `/api/sop/dir/list`,
    method: 'get',
    needToken: true,
    params
  })
}
// 当前目录下流程列表
// - /sop/dir/relation/{id}
export function getCurrentSopList(params) {
  return request({
    url: `/api/sop/dir/relation/sop`,
    method: 'get',
    needToken: true,
    params
  })
}
// 当前权限树
export function getPermissionTree(params) {
  return request({
    url: `/api/sop/company/permission/tree`,
    method: 'get',
    needToken: true,
    params
  })
}
// 添加权限
export function setSopPermission(data) {
  return request({
    url: `/api/sop/permission/add`,
    method: 'post',
    needToken: true,
    data
  })
}
// 获取权限列表
export function getSopPermissionList(params) {
  return request({
    url: `/api/sop/permission`,
    method: 'get',
    needToken: true,
    params
  })
}
// 编辑流程权限
// - /sop/permission/edit
export function editSopPermission(data) {
  return request({
    url: `/api/sop/permission/edit`,
    method: 'put',
    needToken: true,
    data
  })
}
// 移除/sop/permission/remove/
export function removeSopPermission(data) {
  return request({
    url: `/api/sop/permission/remove/${data.id}`,
    method: 'delete',
    needToken: true
  })
}
// 拖动移动接口 /sop/dir/sort
export function dropDirSort(data) {
  return request({
    url: `/api/sop/dir/sort`,
    method: 'put',
    needToken: true,
    data
  })
}
// 批量删除文件夹
export function batchDelFolder(data) {
  return request({
    url: `/api/sop/dir/batch`,
    method: 'delete',
    needToken: true,
    data
  })
}
// 移动
export function folderBtnMove(data) {
  return request({
    url: `/api/sop/dir/sort/button`,
    method: 'put',
    needToken: true,
    data
  })
}
// SOP&文件夹列表
export function getSopAndFolderListData(params) {
  return request({
    url: `/api/sop/dir/list`,
    method: 'get',
    needToken: true,
    params
  })
}
// 文件夹/sop拖动
export function fileDorp(data) {
  return request({
    url: `/api/sop/dir/sort`,
    method: 'put',
    needToken: true,
    data
  })
}
