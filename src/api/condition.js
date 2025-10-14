import request from '@/utils/request'
// 获取条件
export function getConditionDetail(params) {
  return request({
    url: `/api/sop/step/condition/detail/${params.id}`,
    method: 'get',
    needToken: true
  })
}
// 条件新增
export function addCondition(data) {
  return request({
    url: '/api/sop/step/condition',
    method: 'post',
    needToken: true,
    data
  })
}
// 删除条件
export function delCondition(data) {
  return request({
    url: `/api/sop/step/condition/delete/${data.id}`,
    method: 'post',
    needToken: true
  });
}
// 变更条件
export function updateCondition(data) {
  return request({
    url: `/api/sop/step/condition/detail/v1`,
    method: 'post',
    needToken: true,
    data
  })
}

// 根据conditionId获取条件 keys
export function getConditionKeys(params) {
  return request({
    url: `/api/sop/step/condition/filedKeys/v1/${params.id}`,
    method: 'get',
    needToken: true
  })
}
// 根据fieldKey获取条件 操作符
export function getConditionOperator(params) {
  return request({
    url: `/api/sop/basic/field/condition/${params.fieldKey}`,
    method: 'get',
    needToken: true
  })
}
export function getConditionFieldValues(params) {
  return request({
    url: `/api/sop/step/condition/fieldValues/v1/${params.id}`,
    method: 'get',
    needToken: true
  })
}
export function getConditionAllOperator(params) {
  return request({
    url: `/api/sop/basic/field/condition/list`,
    method: 'get',
    needToken: true
  })
}
