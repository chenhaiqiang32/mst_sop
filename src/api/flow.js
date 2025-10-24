import request from '@/utils/request'
// 流程新增
export function addFlow(data) {
  return request({
    url: '/api/sop/main',
    method: 'post',
    needToken: true,
    data
  })
}
// 流程列表
export function getFlowList(params) {
  return request({
    url: '/api/sop/main/listSop',
    method: 'get',
    needToken: true,
    params
  })
}
// 撤销流程
export function destroyFlow(data) {
  return request({
    url: `/api/sop/main/destroy/${data.id}`,
    method: 'put',
    needToken: true
  })
}
// 发布流程
export function publishFlow(data) {
  return request({
    url: `/api/sop/main/publish`,
    method: 'put',
    needToken: true,
    data
  })
}
// 删除流程
export function delFlow(data) {
  return request({
    url: `/api/sop/main/delete/${data.id}`,
    method: 'post',
    needToken: true
  });
}
// 强制删除
export function deleteFlow(data) {
  return request({
    url: `/api/sop/main/force/delete/${data.id}`,
    method: 'post',
    needToken: true
  });
}
// 批量清空
export function clearFlow(data) {
  return request({
    url: `/api/sop/garbage/clear`,
    method: 'post',
    needToken: true,
    data: data.sopIds
  })
}
// 流程详情
export function getFlowDetail(data) {
  return request({
    url: `/api/sop/main/${data.id}`,
    method: 'get',
    needToken: true
  })
}
// 流程详情包含嵌套流程
export function getFlowDetailWithImplant(data) {
  return request({
    url: `/api/sop/main//unfold/${data.id}`,
    method: 'get',
    needToken: true
  });
}
// 更新流程
export function updateFlow(data) {
  return request({
    url: `/api/sop/main/${data.id}`,
    method: 'put',
    needToken: true,
    data: data.dto
  })
}
// 星标流程
export function updateCollect(data) {
  return request({
    url: `/api/sop/collect/${data.sopId}`,
    method: 'post',
    needToken: true
  })
}
// 取消星标
export function cancelCollect(data) {
  return request({
    url: `/api/sop/collect/delete/${data.sopId}`,
    method: 'post',
    needToken: true
  });
}
// 更新执行人
export function updateExecUser(data) {
  return request({
    url: `/api/sop/exec/user/${data.sopId}`,
    method: 'post',
    needToken: true,
    data: data.users
  })
}
// 复制流程
export function copyFlow(data) {
  return request({
    url: `/api/sop/main/copy/${data.id}`,
    method: 'post',
    needToken: true
  })
}
export function recycleFlow(data) {
  return request({
    url: `/api/sop/main/recycle/${data.id}`,
    method: 'put',
    needToken: true
  })
}

// 校验流程
export function checkFlow(params) {
  return request({
    url: `/api/sop/main/check/${params.sopId}`,
    method: 'get',
    needToken: true
  })
}

// 增加AI识别图
export function revampFlowAI(data) {
  return request({
    url: `/api/sop/main/ar/image`,
    method: 'post',
    needToken: true,
    data
  })
}
// 增加AR识别上传
export function arUploadImg(data) {
  return request({
    url: '/api/sop/step/ar/upload',
    method: 'post',
    needToken: true,
    data
  })
}
// 删除AR识别图
export function arDeleteImg(data) {
  return request({
    url: `/api/sop/step/ar/delete`,
    method: 'post',
    needToken: true,
    data: {
      url: data.imageId,
      sopId: data.sopId
    }
  })
}
export function batchDelSop(data) {
  return request({
    url: `/api/sop/main/delete/batch`,
    method: 'post',
    needToken: true,
    data
  });
}

export function setCreatePermission(data) {
  return request({
    url: `/api/sop/permission/move`,
    method: 'post',
    needToken: true,
    data
  })
}
// 流程排序
export function sopBtnMove(data) {
  return request({
    url: `/api/sop/dir/relation/sort/button`,
    method: 'post',
    needToken: true,
    data
  })
}
// 流程批量移动到目录- /sop/dir/relation/batch/add
export function sopBatchMoveToFolder(data) {
  return request({
    url: `/api/sop/dir/move`,
    method: 'put',
    needToken: true,
    data
  })
}
// 流程批量撤销
export function sopBatchDestroyFolder(data) {
  return request({
    url: `/api/sop/main/destroy/batch`,
    method: 'post',
    needToken: true,
    data
  })
}
// 获取流程模板数据
export function getSopTemplateData(params) {
  return request({
    url: `/api/sop/main/sample/file`,
    method: 'get',
    needToken: true
  })
}
// 上传流程导入数据-json
export function importFlowJsonData(data) {
  return request({
    url: `/api/sop/main/import/json`,
    method: 'post',
    needToken: true,
    data: data
  })
}
export function importFlowExcelData(data) {
  return request({
    url: `/api/sop/main/import/excel`,
    method: 'post',
    needToken: true,
    data: data
  })
}
// 位置映射上传数据
export function importLocalMapData(data) {
  return request({
    url: '/api/sop/step/location/import',
    method: 'post',
    needToken: true,
    data: data
  })
}
export function getFlowLookRecordViewData(params) {
  return request({
    url: `/api/sop/record/report/aerial/view/${params.recordId}`,
    method: 'get',
    needToken: true
  })
}
//
export function getFlowLookTaskViewData(params) {
  return request({
    url: `/api/sop/task/aerial/view/${params.taskId}`,
    method: 'get',
    needToken: true
  })
}
// AI 生成
export function sopAiGenerate(data) {
  return request({
    url: `/api/sop/main/ai/process`,
    method: 'post',
    needToken: true,
    data
  })
}

export function getAiGenerateSop(params) {
  return request({
    url: `/api/sop/main/ai/process/data/${params.sopId}`,
    method: 'get',
    needToken: true
  })
}
export function sopAiTextGenerate(data) {
  return request({
    url: `/api/sop/main/ai/process/text`,
    method: 'post',
    needToken: true,
    data
  })
}

// 获取嵌套流程列表
export function getImplantSopList(data) {
  return request({
    url: '/api/sop/main/implantSop/list',
    method: 'post',
    needToken: true,
    data
  })
}

// 获取嵌套流程详情
export function getChildFlow(params) {
  return request({
    url: `/api/sop/main/child/${params.id}`,
    method: 'get',
    needToken: true
  })
}

// 审核流程
export function approvalFlow(data) {
  return request({
    url: '/api/sop/main/approval',
    method: 'put',
    needToken: true,
    data
  })
}

// 保存嵌套流程位置
export function saveUnfoldTemplateContent(data) {
  return request({
    url: '/api/sop/main/save/unfoldTemplateContent',
    method: 'post',
    needToken: true,
    data
  })
}

// 测试SOP上传
export function testSopUpload(data) {
  return request({
    url: '/api/sop/main/saveImageUrl',
    method: 'post',
    needToken: true,
    data
  });
}
