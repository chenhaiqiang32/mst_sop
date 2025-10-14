import { param } from '@/utils'
import request from '@/utils/request'
// 新增组
export function addGroup(data) {
  return request({
    url: `/api/sop/team`,
    method: 'post',
    needToken: true,
    data
  })
}
// 编辑组
export function updateGroup(data) {
  return request({
    url: `/api/sop/team/${data.id}`,
    method: 'put',
    needToken: true,
    data: data.data
  })
}
// 删除组
export function delGroup(data) {
  return request({
    url: `/api/sop/team/delete/${data.teamId}`,
    method: 'post',
    needToken: true
  });
}
// 组列表
export function getGroupList(params) {
  return request({
    url: `/api/sop/team/list`,
    method: 'get',
    needToken: true,
    params
  })
}
// 变更组状态
export function changeGroupStatus(data) {
  return request({
    url: `/api/sop/team/status/${data.teamId}`,
    method: 'put',
    needToken: true
  })
}
// 我的作业
export function getMyGroupList(params) {
  return request({
    url: `/api/sop/team/mine/list`,
    method: 'get',
    needToken: true,
    params
  })
}
// GET /team/sop/relation/{teamId} 查询执行组关联的sop列表
export function getGroupSopList(params) {
  return request({
    url: `/api/sop/team/sop/relation/${params.teamId}`,
    method: 'get',
    needToken: true,
    params
  })
}
// 新增组中流程
export function addGroupSop(data) {
  return request({
    url: `/api/sop/team/sop/relation/${data.teamId}`,
    method: 'post',
    needToken: true,
    data: data.data
  })
}
export function delGroupSop(data) {
  return request({
    url: `/api/sop/team/sop/relation/delete/${data.relationId}`,
    method: 'post',
    needToken: true
  });
}
// 执行人
export function getGroupExecutorList(params) {
  return request({
    url: `/api/sop/team/permission/${params.teamId}`,
    method: 'get',
    needToken: true
  })
}
// 新增执行人
export function addGroupExecutor(data) {
  return request({
    url: `/api/sop/team/permission/${data.teamId}`,
    method: 'post',
    needToken: true,
    data: data.data
  })
}
// 删除执行人
export function delGroupExecutor(data) {
  return request({
    url: `/api/sop/team/permission/delete/${data.permissionId}`,
    method: 'post',
    needToken: true
  });
}
// 流程
// SOP板块数据接口
export function getSelectSopList(data) {
  return request({
    url: '/api/sop/main/industry/category/data',
    method: 'post',
    needToken: true,
    data
  })
}
export function getPublishSopList(params) {
  return request({
    url: '/api/sop/main/published/select',
    method: 'get',
    needToken: true,
    params
  })
}
// 报表任务详情
export function getSopStatement(params) {
  return request({
    url: `/api/sop/record/report/${params.recordId}`,
    method: 'get',
    needToken: true,
    params
  })
}
// 流程模版-测温设备型号下拉接口
export function getTemperatureCollectDeviceList(params) {
  return request({
    url: `/api/sop/temperature/collect/device/select`,
    method: 'get',
    needToken: true,
    params
  })
}
// 流程模版-IOT接口JSON数据获取
export function getIotJsonData(params) {
  return request({
    url: `/api/sop/data/api/redirect`,
    method: 'get',
    needToken: true,
    params
  })
}

export function ExportExcel(data) {
  return request({
    url: `/api/sop/record/report/xls/${data.recordId}`,
    method: 'post',
    needToken: true,
    responseType: 'arraybuffer'
  })
}
export function checkSopIsCanEdit(data) {
  return request({
    url: `/api/sop/main/edit/check`,
    method: 'post',
    needToken: true,
    data
  })
}

// 获取SOP 全局属性
export function getAbbreviatedData(params) {
  return request({
    url: `/api/sop/main/abbreviated/${params.id}`,
    method: 'get',
    needToken: true
  })
}
// 修改SOP 全局属性
export function updateAbbreviatedData(data) {
  return request({
    url: `/api/sop/main/edit/attribute`,
    method: 'put',
    needToken: true,
    data
  })
}
