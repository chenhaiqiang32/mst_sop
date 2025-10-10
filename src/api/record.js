import request from '@/utils/request'
// 获取流程
export function getRecordFlowList(params) {
  return request({
    url: `/api/sop/record/listAll`,
    method: 'get',
    needToken: true,
    params
  })
}

export function getRecordStepList(params) {
  return request({
    url: `/api/sop/step/record/list/${params.recordId}`,
    method: 'get',
    needToken: true,
    params
  })
}
export function getRecordStatistics(params) {
  return request({
    url: `/api/sop/record/status/statistics`,
    method: 'get',
    needToken: true,
    params
  })
}
export function batchExportRecordPdf(data) {
  return request({
    url: `/api/sop/record/import/pdf`,
    method: 'post',
    needToken: true,
    data,
    responseType: 'arraybuffer'
  })
}

export function exportRecordExcel(data) {
  return request({
    url: `/api/sop/record/import/batch/excel`,
    method: 'post',
    needToken: true,
    data,
    responseType: 'arraybuffer'
  })
}

export function saveImageUrl(data) {
  return request({
    url: `/api/sop/record/report/saveImageUrl`,
    method: 'post',
    needToken: true,
    data
  })
}
