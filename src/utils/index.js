import router from '@/router'
/**
 * Created by PanJiaChen on 16/11/18.
 */

/**
 * Parse the time to string
 * @param {(Object|string|number)} time
 * @param {string} cFormat
 * @returns {string | null}
 */
export function parseTime(time, cFormat) {
  if (arguments.length === 0 || !time) {
    return null
  }
  const format = cFormat || '{y}-{m}-{d} {h}:{i}:{s}'
  let date
  if (typeof time === 'object') {
    date = time
  } else {
    if ((typeof time === 'string')) {
      if ((/^[0-9]+$/.test(time))) {
        // support '1548221490638'
        time = parseInt(time)
      } else {
        // support safari
        // https://stackoverflow.com/questions/4310953/invalid-date-in-safari
        // eslint-disable-next-line prefer-regex-literals
        time = time.replace(new RegExp(/-/gm), '/')
      }
    }

    if ((typeof time === 'number') && (time.toString().length === 10)) {
      time = time * 1000
    }
    date = new Date(time)
  }
  const formatObj = {
    y: date.getFullYear(),
    m: date.getMonth() + 1,
    d: date.getDate(),
    h: date.getHours(),
    i: date.getMinutes(),
    s: date.getSeconds(),
    a: date.getDay()
  }
  const time_str = format.replace(/{([ymdhisa])+}/g, (result, key) => {
    const value = formatObj[key]
    // Note: getDay() returns 0 on Sunday
    if (key === 'a') {
      return ['日', '一', '二', '三', '四', '五', '六'][value]
    }
    return value.toString().padStart(2, '0')
  })
  return time_str
}

export function welcomingSpeech() {
  const now = new Date()
  const hour = now.getHours()
  if (hour < 6) {
    return '凌晨好！'
  } else if (hour < 9) {
    return '早上好！'
  } else if (hour < 12) {
    return '上午好！'
  } else if (hour < 14) {
    return '中午好！'
  } else if (hour < 17) {
    return '下午好！'
  } else if (hour < 19) {
    return '傍晚好！'
  } else if (hour < 22) {
    return '晚上好！'
  } else {
    return '夜里好！'
  }
}

/**
 * @param {number} time
 * @param {string} option
 * @returns {string}
 */
export function formatTime(time, option) {
  if (('' + time).length === 10) {
    time = parseInt(time) * 1000
  } else {
    time = +time
  }
  const d = new Date(time)
  const now = Date.now()

  const diff = (now - d) / 1000

  if (diff < 30) {
    return '刚刚'
  } else if (diff < 3600) {
    // less 1 hour
    return Math.ceil(diff / 60) + '分钟前'
  } else if (diff < 3600 * 24) {
    return Math.ceil(diff / 3600) + '小时前'
  } else if (diff < 3600 * 24 * 2) {
    return '1天前'
  }
  if (option) {
    return parseTime(time, option)
  } else {
    return (
      d.getMonth() +
      1 +
      '月' +
      d.getDate() +
      '日' +
      d.getHours() +
      '时' +
      d.getMinutes() +
      '分'
    )
  }
}

/**
 * @param {string} url
 * @returns {Object}
 */
export function getQueryObject(url) {
  url = url == null ? window.location.href : url
  const search = url.substring(url.lastIndexOf('?') + 1)
  const obj = {}
  const reg = /([^?&=]+)=([^?&=]*)/g
  search.replace(reg, (rs, $1, $2) => {
    const name = decodeURIComponent($1)
    let val = decodeURIComponent($2)
    val = String(val)
    obj[name] = val
    return rs
  })
  return obj
}

/**
 * @param {string} input value
 * @returns {number} output value
 */
export function byteLength(str) {
  // returns the byte length of an utf8 string
  let s = str.length
  for (let i = str.length - 1; i >= 0; i--) {
    const code = str.charCodeAt(i)
    if (code > 0x7f && code <= 0x7ff) s++
    else if (code > 0x7ff && code <= 0xffff) s += 2
    if (code >= 0xDC00 && code <= 0xDFFF) i--
  }
  return s
}

/**
 * @param {Array} actual
 * @returns {Array}
 */
export function cleanArray(actual) {
  const newArray = []
  for (let i = 0; i < actual.length; i++) {
    if (actual[i]) {
      newArray.push(actual[i])
    }
  }
  return newArray
}

/**
 * @param {Object} json
 * @returns {Array}
 */
export function param(json) {
  if (!json) return ''
  return cleanArray(
    Object.keys(json).map(key => {
      if (json[key] === undefined) return ''
      return encodeURIComponent(key) + '=' + encodeURIComponent(json[key])
    })
  ).join('&')
}

/**
 * @param {string} url
 * @returns {Object}
 */
export function param2Obj(url) {
  const search = decodeURIComponent(url.split('?')[1]).replace(/\+/g, ' ')
  if (!search) {
    return {}
  }
  const obj = {}
  const searchArr = search.split('&')
  searchArr.forEach(v => {
    const index = v.indexOf('=')
    if (index !== -1) {
      const name = v.substring(0, index)
      const val = v.substring(index + 1, v.length)
      obj[name] = val
    }
  })
  return obj
}

/**
 * @param {string} val
 * @returns {string}
 */
export function html2Text(val) {
  const div = document.createElement('div')
  div.innerHTML = val
  return div.textContent || div.innerText
}

/**
 * Merges two objects, giving the last one precedence
 * @param {Object} target
 * @param {(Object|Array)} source
 * @returns {Object}
 */
export function objectMerge(target, source) {
  if (typeof target !== 'object') {
    target = {}
  }
  if (Array.isArray(source)) {
    return source.slice()
  }
  Object.keys(source).forEach(property => {
    const sourceProperty = source[property]
    if (typeof sourceProperty === 'object') {
      target[property] = objectMerge(target[property], sourceProperty)
    } else {
      target[property] = sourceProperty
    }
  })
  return target
}

/**
 * @param {HTMLElement} element
 * @param {string} className
 */
export function toggleClass(element, className) {
  if (!element || !className) {
    return
  }
  let classString = element.className
  const nameIndex = classString.indexOf(className)
  if (nameIndex === -1) {
    classString += '' + className
  } else {
    classString =
      classString.substr(0, nameIndex) +
      classString.substr(nameIndex + className.length)
  }
  element.className = classString
}

/**
 * @param {string} type
 * @returns {Date}
 */
export function getTime(type) {
  if (type === 'start') {
    return new Date().getTime() - 3600 * 1000 * 24 * 90
  } else {
    return new Date(new Date().toDateString())
  }
}

/**
 * @param {Function} func
 * @param {number} wait
 * @param {boolean} immediate
 * @return {*}
 */
export function debounce(func, wait, immediate) {
  let timeout, args, context, timestamp, result

  const later = function () {
    // 据上一次触发时间间隔
    const last = +new Date() - timestamp
    // 上次被包装函数被调用时间间隔 last 小于设定时间间隔 wait
    if (last < wait && last > 0) {
      timeout = setTimeout(later, wait - last)
    } else {
      timeout = null
      // 如果设定为immediate===true，因为开始边界已经调用过了此处无需调用
      if (!immediate) {
        result = func.apply(context, args)
        if (!timeout) context = args = null
      }
    }
  }

  return function (...args) {
    context = this
    timestamp = +new Date()
    const callNow = immediate && !timeout
    // 如果延时不存在，重新设定延时
    if (!timeout) timeout = setTimeout(later, wait)

    if (callNow) {
      result = func.apply(context, args)
      context = args = null
    }
    return result
  }
}

/**
 * This is just a simple version of deep copy
 * Has a lot of edge cases bug
 * If you want to use a perfect deep copy, use lodash's _.cloneDeep
 * @param {Object} source
 * @returns {Object}
 */
export function deepClone(source) {
  if (!source && typeof source !== 'object') {
    throw new Error('error arguments', 'deepClone')
  }
  const targetObj = source.constructor === Array ? [] : {}
  Object.keys(source).forEach(keys => {
    if (source[keys] && typeof source[keys] === 'object') {
      targetObj[keys] = deepClone(source[keys])
    } else {
      targetObj[keys] = source[keys]
    }
  })
  return targetObj
}

/**
 * @param {Array} arr
 * @returns {Array}
 */
export function uniqueArr(arr) {
  return Array.from(new Set(arr))
}

/**
 * @returns {string}
 */
export function createUniqueString() {
  const timestamp = +new Date() + ''
  const randomNum = parseInt((1 + Math.random()) * 65536) + ''
  return (+(randomNum + timestamp)).toString(32)
}

/**
 * Check if an element has a class
 * @param {HTMLElement} elm
 * @param {string} cls
 * @returns {boolean}
 */
export function hasClass(ele, cls) {
  return !!ele.className.match(new RegExp('(\\s|^)' + cls + '(\\s|$)'))
}

/**
 * Add class to element
 * @param {HTMLElement} elm
 * @param {string} cls
 */
export function addClass(ele, cls) {
  if (!hasClass(ele, cls)) ele.className += ' ' + cls
}

/**
 * Remove class from element
 * @param {HTMLElement} elm
 * @param {string} cls
 */
export function removeClass(ele, cls) {
  if (hasClass(ele, cls)) {
    const reg = new RegExp('(\\s|^)' + cls + '(\\s|$)')
    ele.className = ele.className.replace(reg, ' ')
  }
}
export function dataURItoBlob(base64Data) {
  let byteString;
  if (base64Data.split(',')[0].indexOf('base64') >= 0) { byteString = atob(base64Data.split(',')[1]); } else {
    byteString = unescape(base64Data.split(',')[1]);
  }

  const mimeString = base64Data.split(',')[0].split(':')[1].split(';')[0];
  const ia = new Uint8Array(byteString.length);
  for (let i = 0; i < byteString.length; i++) {
    ia[i] = byteString.charCodeAt(i);
  }
  return new Blob([ia], {
    type: mimeString
  });
}
export function strReplace(str, num) {
  let newStr = str
  if (str.length > num) {
    newStr = newStr.substring(0, num) + '...'
  }
  return newStr
}
export function BrowserType() {
  const userAgent = navigator.userAgent; // 取得浏览器的userAgent字符串
  const isOpera = userAgent.indexOf('Opera') > -1; // 判断是否Opera浏览器
  // eslint-disable-next-line no-mixed-operators
  const isIE = userAgent.indexOf('compatible') > -1 && userAgent.indexOf('MSIE') > -1 && !isOpera || userAgent.indexOf(
    'rv:11') > -1; // 判断是否IE浏览器
  const isEdge = userAgent.indexOf('Windows NT 6.1; Trident/7.0;') > -1 && !isIE; // 判断是否IE的Edge浏览器
  const isFF = userAgent.indexOf('Firefox') > -1; // 判断是否Firefox浏览器
  const isSafari = userAgent.indexOf('Safari') > -1 && userAgent.indexOf('Chrome') == -1; // 判断是否Safari浏览器
  const isChrome = userAgent.indexOf('Chrome') > -1 && userAgent.indexOf('Safari') > -1; // 判断Chrome浏览器
  if (isIE) {
    if (userAgent.indexOf('rv:11') > -1) {
      return 'IE11';
    }
    if (userAgent.indexOf('rv:12') > -1) { // 这一段还没验证
      return 'IE12';
    }
    // eslint-disable-next-line prefer-regex-literals
    const reIE = new RegExp('MSIE (\\d+\\.\\d+);');
    reIE.test(userAgent);
    const fIEVersion = parseFloat(RegExp.$1);
    if (fIEVersion == 7) {
      return 'IE7';
    } else if (fIEVersion == 8) {
      return 'IE8';
    } else if (fIEVersion == 9) {
      return 'IE9';
    } else if (fIEVersion == 10) {
      return 'IE10';
    } else if (fIEVersion == 11) {
      return 'IE11';
    } else if (fIEVersion == 12) {
      return 'IE12';
    } else {
      return '0'
    } // IE版本过低
  } // isIE end
  if (isFF) {
    return 'FF';
  }
  if (isOpera) {
    return 'Opera';
  }
  if (isSafari) {
    return 'Safari';
  }
  if (isChrome) {
    return 'Chrome';
  }
  if (isEdge) {
    return 'Edge';
  }
}
export function getDaysBetween(dateString1, dateString2) {
  const startDate = Date.parse(dateString1);
  const endDate = Date.parse(dateString2);
  const days = (endDate - startDate) / (1 * 24 * 60 * 60 * 1000);
  return days;
}

/**
 * 深拷贝转换
 * @param {(Object)} obj
 * @r
 */
export function ObjectTrans(obj) {
  return JSON.parse(JSON.stringify(obj))
}

// 模板字段转化
export function TemplateTrans(templateKey, templateAllContent) {
  const target = {
    templateKey: ''
  };
  target.templateKey = templateKey;
  const templateContent = templateAllContent.stepContent

  templateContent.forEach(function (el) {
    if (el.fieldContent) {
      target[el.fieldKey] = el.fieldContent.fieldValue
    }
    target[el.fieldKey + '_Require'] = el.fieldRequire
    if (el.feedbackRequire == 1) {
      target.submitRequire = el.submitRequire.toString()
      target.feedbackRequire = el.feedbackRequire
      target.judgeRequire = el.judgeRequire
    }
    if (el.fieldKey == 'title' || el.fieldKey == 'content' || el.fieldKey == 'yesOrNoTitle') {
      target[el.fieldKey + '_autoRead'] = el.autoRead
    }
    if (el.fieldKey == 'audios') {
      target[el.fieldKey + '_audioToText'] = el.audioToText
    }
  })
  target.statisticsTitle = templateAllContent.statisticsTitle ? templateAllContent.statisticsTitle : null
  return target
}

// 数据转化模板
export function FormTransTemplate(templateContent, template, submitRequire) {
  const templateData = ObjectTrans(template)
  console.log('数据表单转化模板', templateContent, template, templateData)
  const templateContentKeys = Object.keys(templateContent)
  for (let i = 0; i < templateData.length; i++) {
    // 服务端模板集
    const templateItem = templateData[i]
    for (let j = 0; j < templateContentKeys.length; j++) {
      // 表单字段集
      const key = templateContentKeys[j]
      // 分割字段
      const keys = key.split('_')
      if (keys.length == 1 && templateItem.fieldKey == keys[0]) {
        templateItem.fieldContent.fieldValue = templateContent[key]
      }
      if (keys.length == 1 && templateItem.feedbackRequire == 1) {
        templateItem[key] = templateContent[key]
      }
      if (keys.length > 1 && templateItem.fieldKey == keys[0] && keys[1] == 'autoRead') {
        templateItem.autoRead = templateContent[key]
      }
      if (keys.length > 1 && templateItem.fieldKey == keys[0] && keys[1] == 'audioToText') {
        templateItem.audioToText = templateContent[key]
      }
    }
  }
  console.log('数据表单转化模板-res', templateData)
  return templateData
}
// 返回唯一标识
export function getUUID() {
  return Math.random().toString(36).substr(3, 10)
}

// 截图文件路径名
export function subFileName(url) {
  const urls = url.split('/')
  return urls && urls.length > 0 ? urls[urls.length - 1] : ''
}

// 将数据对像中的某个字段抽取成新的数组
export function objToArrForKey(arr, key) {
  const newArr = []
  if (arr && arr.length > 0) {
    arr.forEach(item => {
      newArr.push(item[key])
    })
  }
  return newArr
}
// 睡眠等
export function sleep(time) {
  return new Promise((resolve) => {
    setTimeout(resolve, time)
  })
}
// 校验是否存在全角
export function checkHasWholeAngle(str) {
  if (!str) {
    return false
  }
  const strArr = str.match(/[\uff00-\uffff]/g)
  if (strArr && strArr.length > 0) {
    return true
  } else {
    return false
  }
}
/**
 * func (node) => {return node.id === id})
 *  */

export function findNode(tree, func) {
  for (const node of tree) {
    if (func(node)) return node
    if (node.children) {
      const res = findNode(node.children, func)
      if (res) return res
    }
  }
  return null
}
/**
 *
 *
 * */
export function findNodePath(tree, id, path) {
  tree = Array.isArray(tree) ? tree : [tree]
  if (!path) {
    path = []
  }
  for (let i = 0, len = tree.length; i < len; i++) {
    const tempPath = [...path]
    tempPath.push(tree[i].id)
    if (tree[i].id === id) {
      return tempPath
    }
    if (tree[i].children) {
      return findNodePath(tree[i].children, id, tempPath)
    }
  }
}
export function findPathById(treeData, id) {
  for (const node of treeData) {
    if (node.id === id) {
      return [id];
    }
    if (node.children) {
      const childPath = findPathById(node.children, id);
      if (childPath) {
        return [node.id, ...childPath];
      }
    }
  }
}
// 下载文件流
export function downloadFile(file, name, type) {
  const link = document.createElement('a')
  link.href = window.URL.createObjectURL(new Blob([file], {
    type: type
  }))
  link.target = '_blank'
  link.download = name
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
// 通过url下载文件
export function downloadByUrl(url, name) {
  const a = document.createElement('a');
  a.style.display = 'none';
  a.setAttribute('target', '_blank');
  /*
   * download的属性是HTML5新增的属性
   * href属性的地址必须是非跨域的地址，如果引用的是第三方的网站或者说是前后端分离的项目(调用后台的接口)，这时download就会不起作用。
   * 此时，如果是下载浏览器无法解析的文件，例如.exe,.xlsx..那么浏览器会自动下载，但是如果使用浏览器可以解析的文件，比如.txt,.png,.pdf....浏览器就会采取预览模式
   * 所以，对于.txt,.png,.pdf等的预览功能我们就可以直接不设置download属性(前提是后端响应头的Content-Type: application/octet-stream，如果为application/pdf浏览器则会判断文件为 pdf ，自动执行预览的策略)
   */
  name && a.setAttribute('download', name);
  a.href = url;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

// 显示加载 今天、昨天、前天 hh:mm ,其他日期
export function formatTYBTimestamp(timestamp, today, yesterday, beforeYesterday) {
  // 将时间戳转换为Date对象
  const currentDate = new Date();
  const inputDate = new Date(timestamp);

  // 判断是否是今天
  if (
    inputDate.getDate() === currentDate.getDate() &&
    inputDate.getMonth() === currentDate.getMonth() &&
    inputDate.getFullYear() === currentDate.getFullYear()
  ) {
    return `${!today ? '今天' : today} ${formatHMTime(inputDate)}`;
  }

  // 判断是否是昨天
  currentDate.setDate(currentDate.getDate() - 1);
  if (
    inputDate.getDate() === currentDate.getDate() &&
    inputDate.getMonth() === currentDate.getMonth() &&
    inputDate.getFullYear() === currentDate.getFullYear()
  ) {
    return `${!yesterday ? '昨天' : yesterday} ${formatHMTime(inputDate)}`;
  }

  // 判断是否是前天
  currentDate.setDate(currentDate.getDate() - 1);
  if (
    inputDate.getDate() === currentDate.getDate() &&
    inputDate.getMonth() === currentDate.getMonth() &&
    inputDate.getFullYear() === currentDate.getFullYear()
  ) {
    return `${!beforeYesterday ? '前天' : beforeYesterday} ${formatHMTime(inputDate)}`;
  }

  // 其他情况直接显示日期和时间
  return `${inputDate.getFullYear()}-${padZero(inputDate.getMonth() + 1)}-${padZero(
    inputDate.getDate()
  )} ${formatHMTime(inputDate)}`;
}
// 格式化时间，补零
export function padZero(num) {
  return num < 10 ? `0${num}` : num;
}

// 格式化时间，返回hh:mm格式
export function formatHMTime(date) {
  return `${padZero(date.getHours())}:${padZero(date.getMinutes())}`;
}
// 对比两个时间（时分）
export function compareTimes(time1, time2) {
  const minutes1 = toMinutes(time1);
  const minutes2 = toMinutes(time2);
  console.log(minutes1 - minutes2)
  return minutes1 - minutes2;
}
export function toMinutes(timeStr) {
  const parts = timeStr.split(':');
  return parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
}
// 目录树 通过id 查找当前节点下的list
export function findChildrenById(arr, targetId, key) {
  for (const item of arr) {
    if (item[key] === targetId) {
      return item.children
    }

    if (item.children && item.children.length > 0) {
      const result = findChildrenById(item.children, targetId, key)
      if (result) {
        return result
      }
    }
  }
  return null
}
// 目录树通过id 查找当前节点 路径 输出list
export function findNodeById(id, nodes, key, path = []) {
  for (const node of nodes) {
    path.push(node) // 添加当前节点 到路径中
    if (node[key] === id) {
      return path // 如果找到了目标节点，返回路径
    }
    if (node.children && node.children.length > 0) {
      const result = findNodeById(id, node.children, key, path.slice()) // 使用 path.slice() 创建一个新的路径副本
      if (result) {
        return result // 如果在子节点中找到目标节点，返回路径
      }
    }
    path.pop() // 如果当前节点不是目标节点，从路径中移除当前节点的 name
  }
  return null // 如果未找到目标节点，返回 null
}
export function treeAddDisabled(treeData) {
  return treeData.map(node => {
    // 创建一个新的节点对象，避免直接修改原始数据
    const newNode = { ...node };

    // 根据业务需求判断是否修改节点属性
    if (newNode.businessType !== 1) {
      // 如果 businessType 不等于 1，则增加 disabled: true 属性
      newNode.disabled = true;
    }

    // 如果节点有子节点，递归调用 updateNodes
    if (newNode.children && newNode.children.length > 0) {
      newNode.children = treeAddDisabled(newNode.children);
    }

    return newNode;
  });
}
