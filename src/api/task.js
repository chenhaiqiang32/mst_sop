import request from '@/utils/request'
// 新增任务设计
export function addTaskPlan(data) {
  return request({
    url: `/api/sop/task/plan`,
    method: 'post',
    needToken: true,
    data
  })
}
export function updateTaskPlan(data) {
  return request({
    url: `/api/sop/task/plan/${data.planId}`,
    method: 'put',
    needToken: true,
    data
  })
}

export function importTaskPlan(data) {
  return request({
    url: '/api/sop/task/plan/excel/import',
    method: 'post',
    needToken: true,
    data: data
  })
}

export function exportTask(data) {
  return request({
    url: `/api/sop/task/my/excel/export`,
    method: 'post',
    needToken: true,
    data,
    responseType: 'arraybuffer'
  })
}

// 任务设计列表
export function getTaskPlanList(params) {
  return request({
    url: `/api/sop/task/plan/list`,
    method: 'get',
    needToken: true,
    params
  })
}
// 变更设计状态/编辑设计
export function updateTaskPlanStatus(data) {
  return request({
    url: `/api/sop/task/plan/status/${data.planId}`,
    method: 'put',
    needToken: true,
    data
  })
}
// 删除设计
export function delTaskPlan(data) {
  return request({
    url: `/api/sop/task/plan/delete/${data.planId}`,
    method: 'post',
    needToken: true
  });
}

// 任务设计详情
export function getTaskPlanDetail(params) {
  return request({
    url: `/api/sop/task/plan/${params.planId}`,
    method: 'get',
    needToken: true,
    params
  })
}
export function getMyPlanTask(params) {
  return request({
    url: `/api/sop/task/design/record/list`,
    method: 'get',
    needToken: true,
    params
  })
}

export function exportPlanTask(data) {
  return request({
    url: `/api/sop/task/design/record/list/excel/export`,
    method: 'post',
    needToken: true,
    data,
    responseType: 'arraybuffer'
  })
}
// 执行人
// 获取执行人
export function getPlanExecutorList(params) {
  return request({
    url: `/api/sop/task/permission/${params.planId}`,
    method: 'get',
    needToken: true,
    params
  })
}
// 添加
export function addPlanExecutor(data) {
  return request({
    url: `/api/sop/task/permission/${data.planId}`,
    method: 'post',
    needToken: true,
    data: data.data
  })
}
// 删除执行人
export function delPlanExecutor(data) {
  return request({
    url: `/api/sop/task/permission/delete/${data.permissionId}`,
    method: 'post',
    needToken: true
  });
}

// 节假日
export function getExcludeList(params) {
  return request({
    url: `/api/sop/task/plan/exclude/${params.planId}`,
    method: 'get',
    needToken: true
  })
}
// 节假日保存
export function saveExclude(data) {
  return request({
    url: `/api/sop/task/plan/exclude/batchSaveOrUpdateExclude`,
    method: 'post',
    needToken: true,
    data
  })
}
// 删除节假日
export function delExclude(data) {
  return request({
    url: `/api/sop/task/plan/exclude/delete/${data.excludeId}`,
    method: 'post',
    needToken: true
  });
}
// 追加
export function getIncludeList(params) {
  return request({
    url: `/api/sop/task/plan/include/${params.planId}`,
    method: 'get',
    needToken: true
  })
}
// 追加保存
export function saveInclude(data) {
  return request({
    url: `/api/sop/task/plan/include/batchSaveOrUpdateExclude`,
    method: 'post',
    needToken: true,
    data
  })
}
// 删除追加
export function delInclude(data) {
  return request({
    url: `/api/sop/task/plan/include/delete/${data.excludeId}`,
    method: 'post',
    needToken: true
  });
}

// 任务
export function getTaskList(params) {
  return request({
    url: `/api/sop/task/listTaskWithStatistics`,
    method: 'get',
    needToken: true,
    params
  })
}
export function cancelTask(params) {
  return request({
    url: `/api/sop/task/cancel/${params.id}`,
    method: 'get',
    needToken: true,
    params
  })
}

// 获取列表状态
export function getTaskStatusList(params) {
  return request({
    url: `/api/sop/task/status/select`,
    method: 'get',
    needToken: true,
    params
  })
}
// 任务记录
export function getTaskRecordList(params) {
  return request({
    url: `/api/sop/task/record/list`,
    method: 'get',
    needToken: true,
    params
  })
}
// 报表任务详情
export function getTaskStatement(params) {
  return request({
    url: `/api/sop/task/report/${params.id}`,
    method: 'get',
    needToken: true,
    params
  })
}
