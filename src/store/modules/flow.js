import Vue from 'vue';
import {
  addFlow,
  getFlowList,
  destroyFlow,
  publishFlow,
  delFlow,
  deleteFlow,
  clearFlow,
  copyFlow,
  getFlowDetail,
  getFlowDetailWithImplant,
  updateFlow,
  checkFlow,
  updateCollect,
  cancelCollect,
  updateExecUser,
  recycleFlow,
  revampFlowAI,
  arUploadImg,
  arDeleteImg,
  batchDelSop,
  setCreatePermission,
  sopBtnMove,
  sopBatchMoveToFolder,
  sopBatchDestroyFolder,
  getSopTemplateData,
  importFlowJsonData,
  importFlowExcelData,
  getFlowLookRecordViewData,
  getFlowLookTaskViewData,
  sopAiGenerate,
  getAiGenerateSop,
  sopAiTextGenerate,
  importLocalMapData,
  approvalFlow,
  saveUnfoldTemplateContent,
  testSopUpload
} from '@/api/flow';
import { param } from '@/utils';
const state = {
  flowData: sessionStorage.getItem('flowData')
    ? JSON.parse(sessionStorage.getItem('flowData'))
    : {
      sopName: '',
      templateContent: {
        nodes: [],
        edges: []
      }
    },
  activeElement: null,
  // 表单数据
  flowFormData: null,
  // 线条表单
  flowLineData: null,
  // 服务端表单模板数据
  flowTemplateData: {},
  // 表单是否开启自动保存
  formAutoSave: true,
  // 眼镜端实时切换显示
  transformMiniScreen: false,
  // 内容字体大小集合
  contentFontSizeList: []
};
const mutations = {
  SET_FLOWDATA: function (state, flowData) {
    sessionStorage.setItem('flowData', JSON.stringify(flowData));
    state.flowData = flowData;
  },
  SET_ACTIVEELEMENT: function (state, activeElement) {
    state.activeElement = activeElement;
  },
  SET_FLOWFORMDATA: function (state, flowFormData) {
    state.flowFormData = flowFormData;
  },
  SET_FLOWLINEDATA: function (state, flowLineData) {
    state.flowLineData = flowLineData;
  },
  SET_FLOWTEMPLATEDATA: function (state, flowTemplateData) {
    state.flowTemplateData = flowTemplateData;
  },
  SET_FORMAUTOSAVE: function (state, formAutoSave) {
    state.formAutoSave = formAutoSave;
  },
  SET_TRANSFORMMINISCREEN: function (state, transformMiniScreen) {
    state.transformMiniScreen = transformMiniScreen;
  },
  SET_CONTENTFONTSIZELIST: function (state, contentFontSizeList) {
    state.contentFontSizeList = contentFontSizeList;
  }
};
const actions = {
  addFlow({ commit }, params) {
    return new Promise((resolve, reject) => {
      addFlow(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  getFlowList({ commit }, params) {
    return new Promise((resolve, reject) => {
      getFlowList(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  destroyFlow({ commit }, params) {
    return new Promise((resolve, reject) => {
      destroyFlow(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  publishFlow({ commit }, params) {
    return new Promise((resolve, reject) => {
      publishFlow(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  delFlow({ commit }, params) {
    return new Promise((resolve, reject) => {
      delFlow(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  deleteFlow({ commit }, params) {
    return new Promise((resolve, reject) => {
      deleteFlow(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  clearFlow({ commit }, params) {
    return new Promise((resolve, reject) => {
      clearFlow(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  copyFlow({ commit }, params) {
    return new Promise((resolve, reject) => {
      copyFlow(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  getFlowDetail({ commit }, params) {
    return new Promise((resolve, reject) => {
      getFlowDetail(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  getFlowDetailWithImplant({ commit }, params) {
    return new Promise((resolve, reject) => {
      getFlowDetailWithImplant(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  updateFlow({ commit }, params) {
    return new Promise((resolve, reject) => {
      updateFlow(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  checkFlow({ commit }, params) {
    return new Promise((resolve, reject) => {
      checkFlow(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  updateCollect({ commit }, params) {
    return new Promise((resolve, reject) => {
      updateCollect(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  cancelCollect({ commit }, params) {
    return new Promise((resolve, reject) => {
      cancelCollect(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  updateExecUser({ commit }, params) {
    return new Promise((resolve, reject) => {
      updateExecUser(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  recycleFlow({ commit }, params) {
    return new Promise((resolve, reject) => {
      recycleFlow(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  revampFlowAI({ commit }, params) {
    return new Promise((resolve, reject) => {
      revampFlowAI(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  arUploadImg({ commit }, params) {
    return new Promise((resolve, reject) => {
      arUploadImg(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  arDeleteImg({ commit }, params) {
    return new Promise((resolve, reject) => {
      arDeleteImg(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  batchDelSop({ commit }, params) {
    return new Promise((resolve, reject) => {
      batchDelSop(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  setCreatePermission({ commit }, params) {
    return new Promise((resolve, reject) => {
      setCreatePermission(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  sopBtnMove({ commit }, params) {
    return new Promise((resolve, reject) => {
      sopBtnMove(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  sopBatchMoveToFolder({ commit }, params) {
    return new Promise((resolve, reject) => {
      sopBatchMoveToFolder(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  sopBatchDestroyFolder({ commit }, params) {
    return new Promise((resolve, reject) => {
      sopBatchDestroyFolder(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  getFlowMenuList({ commit }, params) {
    const list = [
      {
        id: 'start_template',
        type: 'start',
        // name: '开始',
        name: Vue.prototype.$il8n.t('m.m176'),
        ico: require('@/assets/flow/node/icon_start.png'),
        groupType: 1,
        // 自定义覆盖样式
        style: {}
      },
      {
        id: 'end_template',
        type: 'end',
        // name: '结束',
        name: Vue.prototype.$il8n.t('m.m177'),
        ico: require('@/assets/flow/node/icon_end.png'),
        groupType: 1,
        // 自定义覆盖样式
        style: {}
      },
      {
        id: 'warning_template',
        type: 'warning',
        // name: '告警',
        name: Vue.prototype.$il8n.t('m.m179'),
        ico: require('@/assets/flow/node/icon_warning.png'),
        groupType: 2,
        // 自定义覆盖样式
        style: {}
      },
      {
        id: 'alert_template',
        type: 'alert',
        // name: '提示',
        name: Vue.prototype.$il8n.t('m.m180'),
        ico: require('@/assets/flow/node/icon_alert.png'),
        groupType: 2,
        // 自定义覆盖样式
        style: {}
      },
      {
        id: 'message_template',
        type: 'message',
        // name: '消息',
        name: Vue.prototype.$il8n.t('m.m181'),
        ico: require('@/assets/flow/node/icon_message.png'),
        groupType: 2,
        // 自定义覆盖样式
        style: {}
      },
      {
        id: 'content_template',
        type: 'content',
        // name: '内容',
        name: Vue.prototype.$il8n.t('m.m182'),
        ico: require('@/assets/flow/node/icon_content.png'),
        groupType: 2,
        // 自定义覆盖样式
        style: {}
      },
      {
        id: 'multimedia_template',
        type: 'multimedia',
        // name: '多媒体',
        name: Vue.prototype.$il8n.t('m.m183'),
        ico: require('@/assets/flow/node/icon_multimedia.png'),
        groupType: 2,
        // 自定义覆盖样式
        style: {}
      },
      {
        id: 'picture_template',
        type: 'picture',
        // name: '图片',
        name: Vue.prototype.$il8n.t('m.m184'),
        ico: require('@/assets/flow/node/icon_picture.png'),
        groupType: 2,
        // 自定义覆盖样式
        style: {}
      },
      {
        id: 'videotape_template',
        type: 'videotape',
        // name: '视频',
        name: Vue.prototype.$il8n.t('m.m185'),
        ico: require('@/assets/flow/node/icon_videotape.png'),
        groupType: 2,
        // 自定义覆盖样式
        style: {}
      },
      {
        id: 'content_multimedia_template',
        type: 'content_multimedia',
        // name: '内容+多媒体',
        name: Vue.prototype.$il8n.t('m.m186'),
        ico: require('@/assets/flow/node/icon_content_multimedia.png'),
        groupType: 2,
        // 自定义覆盖样式
        style: {}
      },
      {
        id: 'content_picture_template',
        type: 'content_picture',
        // name: '内容+图片',
        name: Vue.prototype.$il8n.t('m.m187'),
        ico: require('@/assets/flow/node/icon_content_picture.png'),
        groupType: 2,
        // 自定义覆盖样式
        style: {}
      },
      {
        id: 'content_video_template',
        type: 'content_video',
        // name: '内容+视频',
        name: Vue.prototype.$il8n.t('m.m188'),
        ico: require('@/assets/flow/node/icon_content_videotape.png'),
        groupType: 2,
        // 自定义覆盖样式
        style: {}
      },
      {
        id: 'pdf_template',
        type: 'pdf',
        name: 'PDF',
        ico: require('@/assets/flow/node/icon_pdf.png'),
        groupType: 2,
        // 自定义覆盖样式
        style: {}
      },
      // {
      //   id: 'iot_template',
      //   type: 'iot',
      //   name: Vue.prototype.$il8n.t('m.m312'),
      //   ico: require('@/assets/flow/node/icon_iot.png'),
      //   groupType: 2,
      //   // 自定义覆盖样式
      //   style: {}
      // },
      {
        id: 'implant_sop_template',
        type: 'implant_sop',
        name: Vue.prototype.$il8n.t('m.m472'),
        ico: require('@/assets/flow/node/icon_implant_sop.png'),
        groupType: 2,
        // 自定义覆盖样式
        style: {}
      },
      {
        id: 'audio_template',
        type: 'audio',
        // name: '文本(语音)',
        name: Vue.prototype.$il8n.t('m.m190'),
        ico: require('@/assets/flow/node/icon_audio.png'),
        groupType: 3,
        // 自定义覆盖样式
        style: {}
      },
      {
        id: 'num_input_template',
        type: 'num_input',
        // name: '数字',
        name: Vue.prototype.$il8n.t('m.m191'),
        ico: require('@/assets/flow/node/icon_num_input.png'),
        groupType: 3,
        // 自定义覆盖样式
        style: {}
      },
      {
        id: 'single_option_template',
        type: 'single_option',
        // name: '单选',
        name: Vue.prototype.$il8n.t('m.m192'),
        ico: require('@/assets/flow/node/icon_single_option.png'),
        groupType: 3,
        // 自定义覆盖样式
        style: {}
      },
      {
        id: 'multi_option_template',
        type: 'multi_option',
        // name: '多选',
        name: Vue.prototype.$il8n.t('m.m193'),
        ico: require('@/assets/flow/node/icon_multi_option.png'),
        groupType: 3,
        // 自定义覆盖样式
        style: {}
      },
      {
        id: 'yes_or_no_template',
        type: 'yes_or_no',
        // name: '判断',
        name: Vue.prototype.$il8n.t('m.m194'),
        ico: require('@/assets/flow/node/icon_yes_or_no.png'),
        groupType: 3,
        // 自定义覆盖样式
        style: {}
      },

      {
        id: 'photo_template',
        type: 'photo',
        // name: '拍照',
        name: Vue.prototype.$il8n.t('m.m195'),
        ico: require('@/assets/flow/node/icon_photo.png'),
        groupType: 3,
        // 自定义覆盖样式
        style: {}
      },
      {
        id: 'video_template',
        type: 'video',
        // name: '录像',
        name: Vue.prototype.$il8n.t('m.m196'),
        ico: require('@/assets/flow/node/icon_video.png'),
        groupType: 3,
        // 自定义覆盖样式
        style: {}
      },
      // {
      //   id: 'location_report_template',
      //   type: 'location_report',
      //   // name: '位置上报',
      //   name: Vue.prototype.$il8n.t('m.m197'),
      //   ico: require('@/assets/flow/node/location_report.png'),
      //   groupType: 3,
      //   // 自定义覆盖样式
      //   style: {}
      // },
      // {
      //   id: 'location_map_template',
      //   type: 'location_map',
      //   // name: '位置映射',
      //   name: Vue.prototype.$il8n.t('m.m444'),
      //   ico: require('@/assets/flow/node/location_map.png'),
      //   groupType: 3,
      //   // 自定义覆盖样式
      //   style: {}
      // },
      // {
      //   id: "temperature_collect_template",
      //   type: "temperature_collect",
      //   // name: '测温',
      //   name: Vue.prototype.$il8n.t("m.m302"),
      //   ico: require("@/assets/flow/node/icon_temperature_collect.png"),
      //   groupType: 3,
      //   // 自定义覆盖样式
      //   style: {},
      // },
      {
        id: 'brand_recognition_template',
        type: 'brand_recognition',
        // name: '铭牌识别',
        name: Vue.prototype.$il8n.t('m.m199'),
        ico: require('@/assets/flow/node/icon_brand_recognition.png'),
        groupType: 4,
        // 自定义覆盖样式
        style: {}
      },
      {
        id: 'scan_code_template',
        type: 'scan_code',
        name: Vue.prototype.$il8n.t('m.m337'),
        ico: require('@/assets/flow/node/icon_scan_code.png'),
        groupType: 4,
        // 自定义覆盖样式
        style: {}
      }
      // {
      //   id: 'ar_recognition_template',
      //   type: 'ar_recognition',
      //   name: Vue.prototype.$il8n.t('m.m338'),
      //   ico: require('@/assets/flow/node/icon_ar_recognition.png'),
      //   groupType: 4,
      //   // 自定义覆盖样式
      //   style: {}
      // }
    ];
    let res = null;
    if (params.type == 'all') {
      res = [
        {
          id: '1',
          type: 'group',
          // name: '通用组件',
          name: Vue.prototype.$il8n.t('m.m175'),
          ico: '',
          open: true,
          children: list.filter((item) => {
            return item.groupType == 1;
          })
        },
        {
          id: '2',
          type: 'group',
          // name: '展示组件',
          name: Vue.prototype.$il8n.t('m.m178'),
          ico: '',
          open: true,
          children: list.filter((item) => {
            return item.groupType == 2;
          })
        },
        {
          id: '3',
          type: 'group',
          // name: '输入组件',
          name: Vue.prototype.$il8n.t('m.m189'),
          ico: '',
          open: true,
          children: list.filter((item) => {
            return item.groupType == 3;
          })
        },
        {
          id: '4',
          type: 'group',
          // name: 'AI组件',
          name: Vue.prototype.$il8n.t('m.m198'),
          ico: '',
          open: true,
          children: list.filter((item) => {
            return item.groupType == 4;
          })
        }
      ];
    } else if (params.type == 'transform') {
      const fList = list.filter((item) => {
        return item.id != 'start_template' && item.id != 'end_template';
      });
      if (!params.condition) {
        res = fList.filter((item) => {
          return item.id != params.srcTemplateKey;
        });
      } else {
        res = fList.filter((item) => {
          return (
            item.id != params.srcTemplateKey &&
            item.name.indexOf(params.condition) > -1
          );
        });
      }
    }
    return new Promise((resolve, reject) => {
      resolve(res);
    });
  },
  getSopTemplateData({ commit }, params) {
    return new Promise((resolve, reject) => {
      getSopTemplateData(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  importFlowJsonData({ commit }, params) {
    return new Promise((resolve, reject) => {
      importFlowJsonData(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  importFlowExcelData({ commit }, params) {
    return new Promise((resolve, reject) => {
      importFlowExcelData(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  importLocalMapData({ commit }, params) {
    return new Promise((resolve, reject) => {
      importLocalMapData(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  getFlowLookRecordViewData({ commit }, params) {
    return new Promise((resolve, reject) => {
      getFlowLookRecordViewData(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  getFlowLookTaskViewData({ commit }, params) {
    return new Promise((resolve, reject) => {
      getFlowLookTaskViewData(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  sopAiGenerate({ commit }, params) {
    return new Promise((resolve, reject) => {
      sopAiGenerate(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  getAiGenerateSop({ commit }, params) {
    return new Promise((resolve, reject) => {
      getAiGenerateSop(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  sopAiTextGenerate({ commit }, params) {
    return new Promise((resolve, reject) => {
      sopAiTextGenerate(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  approvalFlow({ commit }, params) {
    return new Promise((resolve, reject) => {
      approvalFlow(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  saveUnfoldTemplateContent({ commit }, params) {
    return new Promise((resolve, reject) => {
      saveUnfoldTemplateContent(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  },
  testSopUpload({ commit }, params) {
    return new Promise((resolve, reject) => {
      testSopUpload(params)
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
          reject(error);
        });
    });
  }
};
export default {
  namespaced: true,
  state,
  mutations,
  actions
};
