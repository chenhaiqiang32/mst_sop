<template>
  <div class="logic-flow">
    <div class="logic-flow-desc">
      <div class="flow-desc-l">
        <!-- 回退 -->
        <!-- <template v-if="undoActive">
          <div class="flow-desc-i" @click="handleUndo">
            <img :src="require('@/assets/flow/menu/ic_2.png')" alt="">
          </div>
        </template>
<template v-else>
          <div class="flow-desc-i">
            <img :src="require('@/assets/flow/menu/ic_2_d.png')" alt="">
          </div>
        </template>
<template v-if="redoActive">
          <div class="flow-desc-i" @click="handleRedo">
            <img :src="require('@/assets/flow/menu/ic_1.png')" alt="">
          </div>
        </template>
<template v-else>
          <div class="flow-desc-i">
            <img :src="require('@/assets/flow/menu/ic_1_d.png')" alt="">
          </div>
        </template>
<div class="flow-desc-i-l"></div> -->
        <!-- 放大/缩小 -->
        <div class="flow-desc-i" @click="handleZoom(false)">
          <img :src="require('@/assets/flow/menu/ic_3.png')" alt="" />
        </div>
        <div class="flow-desc-i" @click="handleZoom(true)">
          <img :src="require('@/assets/flow/menu/ic_4.png')" alt="" />
        </div>
        <!-- 适应 -->
        <div class="flow-desc-i" @click="handleTranslateCenter">
          <img :src="require('@/assets/flow/menu/ic_5.png')" alt="" />
          <div class="flow-desc-i-r active">
            <span>{{ $t("m.m406") }}</span>
          </div>
        </div>
        <div class="flow-desc-i-l"></div>
        <!-- 美化 -->
        <div class="flow-desc-i" @click="handleBeautifyNode">
          <img :src="require('@/assets/flow/menu/ic_6.png')" alt="" />
          <div class="flow-desc-i-r active">
            <span>{{ $t("m.m407") }}</span>
          </div>
        </div>

        <!--禁用显示 复制、转化、删除  -->
        <template v-if="!$store.getters.flow.activeElement">
          <div class="flow-desc-i-l"></div>
          <div class="flow-desc-i">
            <img :src="require('@/assets/flow/menu/ic_copy.png')" alt="" />
            <div class="flow-desc-i-r">
              <span>{{ $t("m.m393") }}</span>
            </div>
          </div>
          <div class="flow-desc-i-l"></div>
          <div class="flow-desc-i">
            <img :src="require('@/assets/flow/menu/ic_convert.png')" alt="" />
            <div class="flow-desc-i-r">
              <span>{{ $t("m.m394") }}</span>
            </div>
          </div>
          <div class="flow-desc-i-l"></div>
          <div class="flow-desc-i">
            <img :src="require('@/assets/flow/menu/ic_delete.png')" alt="" />
            <div class="flow-desc-i-r">
              <span>{{ $t("m.m17") }}</span>
            </div>
          </div>
        </template>
        <!-- 显示复制、转化、删除 -->
        <template v-else>
          <div class="flow-desc-i-l"></div>
          <template v-if="
            $store.getters.flow.activeElement.type != 'start' &&
            $store.getters.flow.activeElement.type != 'end' &&
            $store.getters.flow.activeElement.type != 'sequence'
          ">
            <div class="flow-desc-i" @click="handleCopyNode">
              <img :src="require('@/assets/flow/menu/ic_copy_s.png')" alt="" />
              <div class="flow-desc-i-r active">
                <span>{{ $t("m.m393") }}</span>
              </div>
            </div>
          </template>
          <template v-else>
            <div class="flow-desc-i">
              <img :src="require('@/assets/flow/menu/ic_copy.png')" alt="" />
              <div class="flow-desc-i-r">
                <span>{{ $t("m.m393") }}</span>
              </div>
            </div>
          </template>
          <div class="flow-desc-i-l"></div>

          <div class="flow-desc-i" @click="handleMenuTransform"
            v-if="$store.getters.flow.activeElement.type != 'sequence'">
            <img :src="require('@/assets/flow/menu/ic_convert_s.png')" alt="" />
            <div class="flow-desc-i-r active">
              <span>{{ $t("m.m394") }}</span>
            </div>
          </div>
          <div class="flow-desc-i" v-else>
            <img :src="require('@/assets/flow/menu/ic_convert.png')" alt="" />
            <div class="flow-desc-i-r">
              <span>{{ $t("m.m394") }}</span>
            </div>
          </div>
          <div class="flow-desc-i-l"></div>
          <div class="flow-desc-i" @click="handleDelNodeOrLine">
            <img :src="require('@/assets/flow/menu/ic_delete_s.png')" alt="" />
            <div class="flow-desc-i-r active">
              <span>{{ $t("m.m17") }}</span>
            </div>
          </div>
        </template>
      </div>
      <div class="flow-desc-m"></div>
      <!-- 属性设置 -->
      <div class="flow-desc-r">
        <!-- GPS定位 -->
        <!-- <div class="flow-desc-r-i" @click="handleGPSChange">
          <template v-if="$store.getters.flow.flowData.gpsRequire == 1">
            <img :src="require('@/assets/flow/menu/ic_positioning_s.png')" alt="" />
            <div class="flow-desc-r-im active">
              <span>{{ $t("m.m412") }} : {{ $t("m.m411") }}</span>
            </div>
          </template>
          <template v-else>
            <img :src="require('@/assets/flow/menu/ic_positioning.png')" alt="" />
            <div class="flow-desc-r-im">
              <span>{{ $t("m.m412") }} : {{ $t("m.m409") }}</span>
            </div>
          </template>
        </div>
        <div class="flow-desc-r-l"></div> -->
        <!-- 全局录像 -->
        <div class="flow-desc-r-i" @click="handleGlobalRecording">
          <template v-if="$store.getters.flow.flowData.globalVideo == 1">
            <img :src="require('@/assets/flow/menu/ic_picture_recording_s.png')" alt="" />
            <div class="flow-desc-r-im active">
              <span>{{ $t("m.m410") }} : {{ $t("m.m411") }}</span>
            </div>
          </template>
          <template v-else>
            <img :src="require('@/assets/flow/menu/ic_picture_recording.png')" alt="" />
            <div class="flow-desc-r-im">
              <span>{{ $t("m.m410") }} : {{ $t("m.m409") }}</span>
            </div>
          </template>
        </div>
        <div class="flow-desc-r-l"></div>
        <!-- 流程交接 -->
        <div class="flow-desc-r-i" @click="handelProcessHandover">
          <template v-if="$store.getters.flow.flowData.executiveHandover == 1">
            <img :src="require('@/assets/flow/menu/ic_handover_s.png')" alt="" />
            <div class="flow-desc-r-im active">
              <span>{{ $t("m.m408") }} : {{ $t("m.m411") }}</span>
            </div>
          </template>
          <template v-else>
            <img :src="require('@/assets/flow/menu/ic_handover.png')" alt="" />
            <div class="flow-desc-r-im">
              <span>{{ $t("m.m408") }} : {{ $t("m.m409") }}</span>
            </div>
          </template>
        </div>
        <div class="flow-desc-r-l"></div>
        <!-- 离线执行 -->
        <div class="flow-desc-r-i" @click="handleOfflineRequire">
          <template v-if="$store.getters.flow.flowData.offlineRequire == 1">
            <img :src="require('@/assets/flow/menu/ic_outline_s.png')" alt="" />
            <div class="flow-desc-r-im active">
              <span>{{ $t("m.m461") }} : {{ $t("m.m411") }}</span>
            </div>
          </template>
          <template v-else>
            <img :src="require('@/assets/flow/menu/ic_outline.png')" alt="" />
            <div class="flow-desc-r-im">
              <span>{{ $t("m.m461") }} : {{ $t("m.m409") }}</span>
            </div>
          </template>
        </div>
      </div>
    </div>
    <!-- 流程主体 -->
    <div class="logic-flow-main">
      <!-- 流程节点菜单 -->
      <div class="logic-flow-l wsl-hide-scroll" v-if="lf">
        <flow-menu :lf="lf" @handleSopTemplateAutoSave="handleSopTemplateAutoSave"></flow-menu>
      </div>
      <!-- 流程编辑区域 -->
      <div class="logic-flow-m">
        <div class="logic-flow" ref="logicContainer"></div>
      </div>
      <!-- 右侧节点表单 -->
      <template v-if="
        $store.getters.flow.flowFormData &&
        $store.getters.flow.activeElement.type != 'start' &&
        $store.getters.flow.activeElement.type != 'end'
      ">
        <div class="logic-flow-r">
          <div class="logic-flow-rt wsl-hide-scroll">
            <node-form-view :lf="lf"></node-form-view>
          </div>
          <div class="logic-flow-rm" :class="$store.getters.flow.transformMiniScreen ? 'show' : 'hide'">
            <div class="showViewVisible" @click="handleTransformNodeShowView">
              <img :src="require('@/assets/flow/fullScreen.png')" alt="" />
            </div>
            <node-show-view></node-show-view>
          </div>
        </div>
      </template>
      <!-- 流程线条表单 -->
      <template v-if="$store.getters.flow.flowLineData">
        <div class="logic-flow-r">
          <div class="logic-flow-rt wsl-hide-scroll">
            <line-form-view :lf="lf" @handleUpdateNodeData="handleUpdateNodeData"></line-form-view>
          </div>
        </div>
      </template>
      <!-- 点击菜单 -->
      <template v-if="nodeMenuConfig.active">
        <div class="node-menu-condition" :style="nodeMenuStyle">
          <div class="node-menu-c-m">
            <template v-if="
              $store.getters.flow.activeElement &&
              $store.getters.flow.activeElement.type != 'sequence'
            ">
              <div class="node-menu-item" @click.stop="handleMenuCopy" v-if="
                $store.getters.flow.activeElement.type != 'start' &&
                $store.getters.flow.activeElement.type != 'end'
              ">
                <!-- 复制 -->
                <el-tooltip class="item" effect="dark" :content="$t('m.m393')" placement="top">
                  <img class="node-menu-item-icon NOT_SELECTED_NODE_TEXT" :src="require('@/assets/flow/menu/ic_copy_s.png')" alt="" />
                </el-tooltip>
              </div>
              <!-- 转换 -->
              <div class="node-menu-item" @click.stop="handleMenuTransform">
                <el-tooltip class="item" effect="dark" :content="$t('m.m394')" placement="top">
                  <img class="node-menu-item-icon NOT_SELECTED_NODE_TEXT" :src="require('@/assets/flow/menu/ic_convert_s.png')" alt="" />
                </el-tooltip>
              </div>
            </template>
            <!-- 删除 -->
            <div class="node-menu-item" @click.stop="handleDelNodeOrLine">
              <el-tooltip class="item" effect="dark" :content="$t('m.m17')" placement="top">
                <img class="node-menu-item-icon NOT_SELECTED_NODE_TEXT" :src="require('@/assets/flow/menu/ic_delete_s.png')" alt="" />
              </el-tooltip>
            </div>
          </div>
          <!-- 转换列表 -->
          <template v-if="nodeMenuConfig.transformVisible">
            <div class="node-menu-transform">
              <div class="node-menu-transform-t">
                <span>{{ $t("m.m397") }}</span>
              </div>
              <div class="node-menu-transform-d">
                <el-input class="node-menu-transform-d-input" :placeholder="$t('m.m390')"
                  v-model="transformSearch.condition" @input="handleSearchTransform">
                  <i slot="prefix" class="el-input__icon el-icon-search"></i>
                </el-input>
              </div>
              <div class="node-menu-transform-m">
                <div class="node-menu-transform-mi" v-for="(item, index) in transformList" :key="`transform_${index}`"
                  @click.stop="handleTransform(item)">
                  <img :src="item.ico" alt="" />
                  <div class="node-menu-transform-mil">
                    <span>{{ item.name }}</span>
                  </div>
                </div>
              </div>
            </div>
          </template>
        </div>
      </template>
    </div>
  </div>
</template>
<script>
import LogicFlow from '@logicflow/core';
import '@logicflow/core/dist/style/index.css';
import '@logicflow/extension/lib/style/index.css';
import FlowMenu from './flowMenu';

import {
  sequence,
  dagre,
  registerStart,
  registerEnd,
  registerWarning,
  registerAlert,
  registerMessage,
  registerContent,
  registerMultimedia,
  registerPicture,
  registerVideotape,
  registerContentVideo,
  registerContentMultimedia,
  registerContentPicture,
  registerPdf,
  registerIot,
  registerImplantSop,
  registerAudio,
  registerNumInput,
  registerSingleOption,
  registerMultiOption,
  registerYesOrNo,
  registerPhoto,
  registerVideo,
  registerLocationReport,
  registerLocationMap,
  registerArRecognition,
  registerBrandRecognition,
  registerScanCode,
  registerTemperatureCollect
} from './registerNode';

import nodeFormView from './nodeForm.vue';
import nodeShowView from './nodeShow.vue';
import lineFormView from './lineForm.vue';
import { ObjectTrans, TemplateTrans, sleep } from '@/utils';
export default {
  name: 'logicFlowView',
  data() {
    return {
      copying: false, // 标记是否正在复制
      deling: false, // 标记是否正在删除
      debounceTimeout: null, // 存储定时器ID 用于拖拽防抖
      debounceTimeout2: null, // 存储定时器ID 用于条件拖拽
      lf: null,
      activeNodes: [],
      activeEdges: [],
      nodeMenuConfig: {
        active: false,
        left: 0,
        top: 0,
        transformVisible: false,
        scale: 1
      },
      transformList: [],
      transformSearch: {
        condition: ''
      },
      undoActive: false,
      redoActive: false,
      isCanOperation: true,
      beautifyStatus: null
    };
  },
  props: ['initData'],
  components: { FlowMenu, nodeFormView, nodeShowView, lineFormView },
  computed: {
    nodeMenuStyle() {
      return {
        left: `${this.nodeMenuConfig.left}px`,
        top: `${this.nodeMenuConfig.top}px`,
        transform: `scale(${this.nodeMenuConfig.scale})`,
        transformOrigin: '0 100%'
      };
    }
  },
  created() { },
  mounted() {
    this.handleInitLogicFlow();
  },
  methods: {
    handleGetSopDetail: async function () {
      if (!this.$store.getters.flow.flowData.sopId) {
        return false;
      }
      const res = await this.$store.dispatch('flow/getFlowDetail', {
        id: this.$store.getters.flow.flowData.sopId
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      this.$store.commit('flow/SET_FLOWDATA', res.data);
      this.beautifyStatus = res.data.beautifyStatus == 1 ? 0 : 1;
      this.lf.render(res.data.templateContent);
    },
    handleInitLogicFlow: function () {
      this.handleInitContentFontSize();
      this.lf = new LogicFlow({
        container: this.$refs.logicContainer,
        grid: false,
        background: {
          backgroundColor: '#f4f4f4'
        },
        snapline: false,
        adjustEdgeStartAndEnd: true,
        adjustEdge: true,
        hideAnchors: false,
        nodeTextEdit: false,
        edgeTextEdit: false,
        textEdit: false,
        edgeTextDraggable: true,
        outline: false,
        hoverOutline: false,
        nodeSelectedOutline: false,
        edgeSelectedOutline: false,
        keyboard: {
          enabled: true,
          shortcuts: [
            {
              keys: ['cmd + v', 'ctrl + v'],
              callback: () => {
                this.handleCopyNode();
              }
            },
            {
              keys: ['cmd + y', 'ctrl + y'],
              callback: () => { }
            },
            {
              keys: ['cmd + z', 'ctrl + z'],
              callback: () => { }
            }
          ]
        },
        plugins: [dagre]
      });
      this.handleRegisterNode();
      this.handleSetFlowConfig();
      this.lf.render(this.initData);
      this.handleFlowMonitor();
      this.$store.commit('flow/SET_FORMAUTOSAVE', true);
      this.beautifyStatus =
        this.$store.getters.flow.flowData.beautifyStatus == 1 ? 0 : 1;
      if (this.beautifyStatus != 1) {
        this.handleBeautifyNode();
      } else {
        this.handleTranslateCenter();
      }
      this.handleInitFormBus();
    },
    handleRegisterNode: function () {
      registerStart(this.lf);
      registerEnd(this.lf);
      registerWarning(this.lf);
      registerAlert(this.lf);
      registerMessage(this.lf);
      registerContent(this.lf);
      registerMultimedia(this.lf);
      registerPicture(this.lf);
      registerVideotape(this.lf);
      registerContentVideo(this.lf);
      registerContentMultimedia(this.lf);
      registerContentPicture(this.lf);
      registerPdf(this.lf);
      registerIot(this.lf);
      registerImplantSop(this.lf);
      registerAudio(this.lf);
      registerNumInput(this.lf);
      registerSingleOption(this.lf);
      registerMultiOption(this.lf);
      registerYesOrNo(this.lf);
      registerPhoto(this.lf);
      registerVideo(this.lf);
      registerLocationReport(this.lf);
      registerLocationMap(this.lf);
      registerArRecognition(this.lf);
      registerBrandRecognition(this.lf);
      registerScanCode(this.lf);
      registerTemperatureCollect(this.lf);
      this.lf.register(sequence);
    },
    handleSetFlowConfig: function () {
      this.lf.setDefaultEdgeType('sequence');
    },
    // 表单中字体大小
    handleInitContentFontSize: function () {
      this.$store.commit('flow/SET_CONTENTFONTSIZELIST', [
        {
          label: this.$t('m.m386'),
          value: '28'
        },
        {
          label: this.$t('m.m387'),
          value: '32'
        },
        {
          label: this.$t('m.m388'),
          value: '36'
        },
        {
          label: this.$t('m.m389'),
          value: '40'
        }
      ]);
    },
    // 流程事件监听
    handleFlowMonitor: function () {
      this.lf.on('node:add,node:dnd-add', ({ data }) => {
        // console.log('node:add,node:dnd-add', data)
        this.handleCreateNode(data);
        this.handleSopTemplateAutoSave();
      });
      this.lf.on('selection:selected', ({ data }) => {
        // console.log('selection:selected', data)
        this.handleClickNode(data);
      });
      this.lf.on('node:click,edge:click', ({ data }) => {
        // console.log('node:click,edge:click', data)
        this.handleClickNode(data);
      });
      this.lf.on('node:delete', ({ data }) => {
        // console.log('node:delete,', data)
        if (
          this.$store.getters.flow.activeElement &&
          this.$store.getters.flow.activeElement.id == data.id
        ) {
          this.handleClearNodeMenu();
          this.handleClearActiveElement();
        }
        this.handleSopTemplateAutoSave();
      });
      this.lf.on('edge:delete', ({ data }) => {
        // console.log('edge:delete,', data)
        if (
          this.$store.getters.flow.activeElement &&
          this.$store.getters.flow.activeElement.id == data.id
        ) {
          this.handleClearNodeMenu();
          this.handleClearActiveElement();
        }
      });
      this.lf.on('node:drop', ({ data }) => {
        // 清除拖拽定时器
        if (this.debounceTimeout) {
          clearTimeout(this.debounceTimeout);
        }
        this.debounceTimeout = setTimeout(() => {
          this.handleSetActiveElement(data);
          this.handleSetNodeMenuConfig(data);
          this.handleSopTemplateAutoSave();
          this.handleClickNode(data);
        }, 500); // 0.5s后执行
      });
      this.lf.on('node:contextmenu', ({ data, position }) => {
        // console.log('node:contextmenu', data, position)
      });
      this.lf.on('edge:add', async ({ data }) => {
        await this.handleCreateLine(data);
        this.handleSopTemplateAutoSave();
      });
      this.lf.on('edge:adjust', ({ data }) => {
        // 清除拖拽定时器
        if (this.debounceTimeout2) {
          clearTimeout(this.debounceTimeout2);
        }

        this.debounceTimeout2 = setTimeout(() => {
          this.handleSetActiveElement(data);
          this.handleSetNodeMenuConfig(data);
          this.handleSopTemplateAutoSave();
          this.handleClickNode(data);
        }, 500); // 0.5s后执行
      });
      this.lf.on('edge:exchange-node', ({ data }) => {
        // console.log('edge:exchange-node', data)
        this.handleSopTemplateAutoSave();
      });
      this.lf.on('anchor:dragstart', ({ data }) => {
        // console.log('anchor:dragstart', data)
      });
      this.lf.on('anchor:drop', ({ data }) => {
        // console.log('anchor:drop', data)
      });
      this.lf.on('anchor:dragend', ({ data }) => {
        // console.log('anchor:dragend', data)
      });
      this.lf.on('connection:not-allowed', ({ data, msg }) => {
        // console.log('connection:not-allowed', data, msg)
      });
      this.lf.on('graph:transform', ({ data }) => {
        // console.log('graph:transform', data)
        this.handleClearNodeMenu();
      });
      this.lf.on('blank:click', ({ data }) => {
        // console.log('blank:click', data)
        // 通知右侧表单触发保存，复用同一个保存函数
        this.$bus.$emit('triggerNodeAutoSave');
        this.handleClearNodeMenu();
        this.handleClearActiveElement();
      });
      this.lf.on('history:change', ({ data }) => {
        // console.log('history:change', data)
        const { redoAble, undoAble } = data;
        this.undoActive = undoAble;
        this.redoActive = redoAble;
      });
      this.lf.on('node:mousemove', ({ data, e }) => {
        // console.log('node:mousemove', data)
        this.handleClearNodeMenu();
      });
    },
    handleCreateLine: async function (node) {
      const sourceNode = this.lf.getProperties();
      const targetNode = this.lf.getProperties(node.targetNodeId);
      const res = await this.$store.dispatch('condition/addCondition', {
        conditionUuid: node.id,
        fromStepUuid: node.sourceNodeId,
        toStepUuid: node.targetNodeId
      });
      if (res.code != 200) {
        this.lf.deleteEdge(node.id);
        this.$message.error(res.msg);
        return false;
      }
      this.lf.setProperties(node.id, {
        ...res.data
      });
      this.handleSopTemplateAutoSave();
    },
    handleCreateNode: async function (data) {
      // 创建组件
      const resAdd = await this.$store.dispatch('step/addNode', {
        templateKey: data.properties.templateKey,
        sopId: this.$store.getters.flow.flowData.sopId,
        stepUuid: data.id,
        name: data.properties.name,
        type: data.type
      });
      if (resAdd.code != 200) {
        this.lf.deleteNode(data.id);
        this.$message.error(resAdd.msg);
        return false;
      }
      this.handleSopTemplateAutoSave();
    },
    // 点击节点/线条
    handleClickNode: async function (node) {
      if (!node) return false;
      this.handleSetNodeMenuConfig(node);
      this.$store.commit('flow/SET_FORMAUTOSAVE', false);
      this.handleSetActiveElement(node);
      if (node.type !== 'sequence') {
        this.$store.commit('flow/SET_FLOWLINEDATA', null);
        // 节点
        const res = await this.$store.dispatch('step/getNode', {
          id: node.id
        });
        if (res.code != 200) {
          this.$message.error(res.msg);
          this.$store.commit('flow/SET_FORMAUTOSAVE', true);
          return false;
        }
        this.$nextTick(() => {
          const nodeFormData = TemplateTrans(node.type + '_template', res.data);
          this.$store.commit('flow/SET_FLOWFORMDATA', {
            ...nodeFormData,
            stepId: node.id
          });
          this.$store.commit('flow/SET_FLOWTEMPLATEDATA', res.data.stepContent);
          this.handleSetActiveElement({
            ...node,
            stepId: res.data.stepId
          });
        });
      } else {
        this.$store.commit('flow/SET_FLOWFORMDATA', null);
        this.$store.commit('flow/SET_FLOWTEMPLATEDATA', null);
        // 线条
        const resKeys = await this.$store.dispatch(
          'condition/getConditionKeys',
          {
            id: node.id
          }
        );
        if (resKeys.code != 200) {
          this.$message.error(resKeys.msg);
          return false;
        }
        if (resKeys.data && resKeys.data.length > 0) {
          // 线条表单数据
          this.$nextTick(() => {
            this.$store.commit('flow/SET_FLOWLINEDATA', resKeys.data);
          });
        } else {
          this.$store.commit('flow/SET_FORMAUTOSAVE', true);
          return false;
        }
      }
      await sleep(1000 * 0.5);
      this.$store.commit('flow/SET_FORMAUTOSAVE', true);
    },
    handleInitFormBus: function () {
      this.$bus.$on(
        'handleUpdateNodeData',
        (type, targetTitle, content, targetId) => {
          this.handleUpdateNodeData(type, targetTitle, content, targetId);
        }
      );
    },
    handleClearFormBus: function () {
      this.$bus.$off('handleUpdateNodeData');
    },
    // 设置当前点击元素
    handleSetActiveElement: function (data) {
      this.$nextTick(() => {
        this.$store.commit('flow/SET_ACTIVEELEMENT', data);
      });
    },
    //  设置节点的功能按钮显示
    handleSetNodeMenuConfig: function (data) {
      const transform = this.lf.getTransform();
      this.$set(this.nodeMenuConfig, 'active', true);
      this.$set(this.nodeMenuConfig, 'scale', transform.SCALE_X);
      this.handleNodeMenuPosition(data);
    },
    // 节点/线条点击后功能按钮显示
    handleNodeMenuPosition: function (data) {
      const { SCALE_X, SCALE_Y, TRANSLATE_X, TRANSLATE_Y } =
        this.lf.getTransform();
      const Model = this.lf.graphModel.getElement(data.id);
      if (!Model) {
        console.warn(`找不到元素${data.id}`);
        return;
      }
      let x;
      let y;
      if (Model.BaseType === 'edge') {
        x = Number.MIN_SAFE_INTEGER;
        y = Number.MAX_SAFE_INTEGER;

        const edgeData = Model.getData();
        console.log(edgeData);
        if (edgeData.pointsList && edgeData.pointsList.length > 2) {
          const x1 = edgeData.pointsList[0].x;
          const x2 = edgeData.pointsList[1].x;
          const y1 = edgeData.pointsList[0].y;
          const y2 = edgeData.pointsList[1].y;
          x = (x1 + x2) / 2 - 20;
          y = (y1 + y2) / 2;
          // edgeData.pointsList.forEach((point) => {
          //   x = Math.max(point.x, x);
          //   y = Math.min(point.y, y);
          // });
        } else {
          const x1 = Math.max(edgeData.startPoint.x, x);
          const y1 = Math.min(edgeData.startPoint.y, y);
          const x2 = Math.max(edgeData.endPoint.x, x);
          const y2 = Math.min(edgeData.endPoint.y, y);
          x = (x2 + x1) / 2;
          y = (y2 + y1) / 2;
        }
        x = x * SCALE_X + TRANSLATE_X;
        y = y * SCALE_Y + TRANSLATE_Y;
      }
      if (Model.BaseType === 'node') {
        x =
          data.x * SCALE_X +
          TRANSLATE_X +
          (Model.width * SCALE_X) / 2 -
          170 * SCALE_X;
        y =
          data.y * SCALE_Y +
          TRANSLATE_Y -
          (Model.height * SCALE_Y) / 2 -
          20 * SCALE_Y;
      }
      this.$set(this.nodeMenuConfig, 'left', x);
      this.$set(this.nodeMenuConfig, 'top', y);
    },
    // 清除点击后功能按钮显示
    handleClearNodeMenu: function () {
      this.nodeMenuConfig = {
        active: false,
        top: 0,
        left: 0,
        transformVisible: false,
        scale: 1
      };
      this.transformSearch = {
        condition: ''
      };
    },
    // 复制
    handleCopyNode: async function () {
      const elements = this.lf.getSelectElements(true);
      if (elements.nodes.length == 0) {
        this.$message('请选中需要复制的组件');
        return;
      }
      if (this.copying) {
        this.$message('操作频繁，请稍等');
        return;
      } // 如果正在执行，直接返回
      this.copying = true;

      if (elements.nodes && elements.nodes.length > 0) {
        const srcStepUuid = elements.nodes[0].id;
        const newNode = this.lf.cloneNode(srcStepUuid);
        await sleep(1000 * 0.5);
        const res = await this.$store.dispatch('step/copyNode', {
          srcStepUuid,
          tarStepUuid: newNode.id
        });
        if (res.code != 200) {
          this.$message.error(res.msg);
          this.lf.deleteNode(newNode.id);
          return false;
        }
      }

      // 1秒后允许再次触发
      setTimeout(() => {
        this.copying = false;
      }, 1000);
    },
    handleDelNodeOrLine: function () {
      if (this.deling) {
        this.$message('操作频繁，请稍等');
        return;
      } // 如果正在执行，直接返回
      this.deling = true;
      if (this.$store.getters.flow.activeElement.type !== 'sequence') {
        this.handleDeleteNode();
      } else {
        this.handleDeleteCondition();
      }
      // 1秒后允许再次触发
      setTimeout(() => {
        this.deling = false;
      }, 1000);
    },
    // 删除节点
    handleDeleteNode: async function () {
      const res = await this.$store.dispatch('step/delNode', {
        id: this.$store.getters.flow.activeElement.id
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      this.lf.deleteNode(this.$store.getters.flow.activeElement.id);
      this.handleClearNodeMenu();
      this.handleClearActiveElement();
      this.handleSopTemplateAutoSave();
    },
    // 删除线条
    handleDeleteCondition: async function () {
      this.lf.graphModel.deleteEdgeById(
        this.$store.getters.flow.activeElement.id
      );
      this.handleClearNodeMenu();
      this.handleClearActiveElement();
      this.handleSopTemplateAutoSave();
    },
    // 清除当前选中
    handleClearActiveElement: function () {
      this.activeEdges = [];
      this.activeNodes = [];
      this.$store.commit('flow/SET_FLOWFORMDATA', null);
      this.$store.commit('flow/SET_FLOWLINEDATA', null);
      this.$store.commit('flow/SET_FLOWTEMPLATEDATA', null);
      this.$store.commit('flow/SET_ACTIVEELEMENT', null);
    },
    hasLine(sourceNodeId, targetNodeId) {
      const flowData = ObjectTrans(this.$store.getters.flow.flowData);
      for (let i = 0; i < flowData.templateContent.edges.length; i++) {
        const line = flowData.templateContent.edges[i];
        if (
          line.sourceNodeId === sourceNodeId &&
          line.targetNodeId === targetNodeId
        ) {
          return true;
        }
      }
      return false;
    },
    // 是否含有相反的线
    hasOppositeLine(from, to) {
      return this.hasLine(to, from);
    },
    handleUndo: function () {
      this.lf.undo();
    },
    handleRedo: function () {
      this.lf.redo();
    },
    handleZoom: function (type) {
      this.lf.zoom(type);
    },
    // 一键美化
    handleBeautifyNode: function () {
      this.handleClearActiveElement();
      this.handleClearNodeMenu();
      this.lf.extension.dagre &&
        this.lf.extension.dagre.layout({
          nodesep: 50,
          ranksep: 50
        });
      this.lf.graphModel.translateCenter();
      this.handleSopTemplateAutoSave();
    },
    // 适应
    handleTranslateCenter: function () {
      this.lf.graphModel.transformModel.resetZoom();
      this.lf.graphModel.translateCenter();
    },
    // 右侧表单切换显示区域
    handleTransformNodeShowView: function () {
      if (this.$store.getters.flow.transformMiniScreen) {
        this.$store.commit('flow/SET_TRANSFORMMINISCREEN', false);
      } else {
        this.$store.commit('flow/SET_TRANSFORMMINISCREEN', true);
      }
    },
    // 更新节点更新显示
    handleUpdateNodeData: async function (
      type,
      targetTitle,
      content,
      targetId
    ) {
      this.isCanOperation = false;
      if (type == 'node') {
        await this.handleGetSopDetail();
        const properties = this.lf.getNodeModelById(targetId).getProperties();
        properties.title = targetTitle;
        properties.correct = content;
        this.lf.getNodeModelById(targetId).setProperties(properties);
      } else {
        // 线
        this.lf.graphModel.updateText(
          this.$store.getters.flow.activeElement.id,
          content
        );
      }
      const graphData = this.lf.getGraphData();
      const oldFormData = ObjectTrans(this.$store.getters.flow.flowData);
      oldFormData.templateContent = graphData;
      this.$store.commit('flow/SET_FLOWDATA', oldFormData);
      this.lf.render(this.$store.getters.flow.flowData.templateContent);
      this.isCanOperation = true;
      this.handleSopTemplateAutoSave();
    },
    // auto保存流程
    async handleSopTemplateAutoSave() {
      if (!this.$store.getters.flow.formAutoSave) {
        return false;
      }
      const graphData = this.lf.getGraphData();
      const oldFormData = ObjectTrans(this.$store.getters.flow.flowData);
      oldFormData.templateContent = graphData;
      this.$store.commit('flow/SET_FLOWDATA', oldFormData);
      const res = await this.$store.dispatch('flow/updateFlow', {
        id: this.$store.getters.flow.flowData.sopId,
        dto: {
          beautifyStatus: this.beautifyStatus,
          templateContent: JSON.stringify(graphData)
        }
      });
      if (res.code == 200) {
        this.$store.commit('flow/SET_FLOWDATA', res.data);
      } else {
        this.$message.error(res.msg);
      }
      this.handleGetSopDetail();
    },
    // 复制
    handleMenuCopy: function () {
      this.handleCopyNode();
    },
    // 转换
    handleMenuTransform: async function () {
      this.$set(this.nodeMenuConfig, 'transformVisible', true);
      this.transformList = await this.$store.dispatch('flow/getFlowMenuList', {
        type: 'transform',
        srcTemplateKey:
          this.$store.getters.flow.activeElement.properties.templateKey
      });
    },
    // 转换组件列表搜索
    handleSearchTransform: async function () {
      this.transformList = await this.$store.dispatch('flow/getFlowMenuList', {
        type: 'transform',
        srcTemplateKey:
          this.$store.getters.flow.activeElement.properties.templateKey,
        condition: this.transformSearch.condition
      });
    },
    // 转换组件确定转换
    handleTransform: async function (row) {
      if (
        !this.$store.getters.flow.activeElement ||
        !this.$store.getters.flow.activeElement.id
      ) {
        return false;
      }
      const res = await this.$store.dispatch('step/transformNode', {
        stepUuid: this.$store.getters.flow.activeElement.id,
        templateKey: row.id
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      this.lf.graphModel.updateAttributes(
        this.$store.getters.flow.activeElement.id,
        {
          type: row.type,
          properties: {
            templateKey: row.id,
            name: row.name,
            title: this.$store.getters.flow.activeElement.properties.title,
            correct: res.data.correct
          }
        }
      );
      this.handleClearNodeMenu();
      this.handleClearActiveElement();
      await this.handleGetSopDetail();
      const graphData = this.lf.getGraphData();
      const oldFormData = ObjectTrans(this.$store.getters.flow.flowData);
      oldFormData.templateContent = graphData;
      this.$store.commit('flow/SET_FLOWDATA', oldFormData);
      this.lf.render(this.$store.getters.flow.flowData.templateContent);
    },
    // GPS
    handleGPSChange: function () {
      const flowSopData = ObjectTrans(this.$store.getters.flow.flowData);
      this.$set(flowSopData, 'gpsRequire', flowSopData.gpsRequire == 1 ? 0 : 1);
      this.$store.commit('flow/SET_FLOWDATA', flowSopData);
      this.handleGlobalPropertiesChange();
    },
    // 全局录像
    handleGlobalRecording: function () {
      const flowSopData = ObjectTrans(this.$store.getters.flow.flowData);
      this.$set(
        flowSopData,
        'globalVideo',
        flowSopData.globalVideo == 1 ? 0 : 1
      );
      this.$store.commit('flow/SET_FLOWDATA', flowSopData);
      this.handleGlobalPropertiesChange();
    },
    // 交接班
    handelProcessHandover: function () {
      const flowSopData = ObjectTrans(this.$store.getters.flow.flowData);
      this.$set(
        flowSopData,
        'executiveHandover',
        flowSopData.executiveHandover == 1 ? 0 : 1
      );
      this.$store.commit('flow/SET_FLOWDATA', flowSopData);
      this.handleGlobalPropertiesChange();
    },
    // 离线执行
    handleOfflineRequire: function () {
      const flowSopData = ObjectTrans(this.$store.getters.flow.flowData);
      this.$set(
        flowSopData,
        'offlineRequire',
        flowSopData.offlineRequire == 1 ? 0 : 1
      );
      this.$store.commit('flow/SET_FLOWDATA', flowSopData);
      this.handleGlobalPropertiesChange();
    },
    // 全局属性
    handleGlobalPropertiesChange: async function () {
      const res = await this.$store.dispatch('sop/updateAbbreviatedData', {
        ...this.$store.getters.flow.flowData
      });
      if (res.code != 200) {
        this.$message.error(res.msg);
        return false;
      }
      this.$message.success(this.$t('m.m417'));
      this.handleGetSopDetail();
    },
    handleIsCanOperation: function () {
      if (!this.isCanOperation) {
        return false;
      }
      return true;
    }
  },
  beforeDestroy() {
    this.handleClearActiveElement();
    this.handleClearFormBus();
  }
};
</script>
<style scoped lang="scss">
.logic-flow {
  width: 100%;
  height: 100%;

  .logic-flow-desc {
    width: 100%;
    height: 56px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: #fff;
    border-bottom: 1px solid #e0e0e0;

    .flow-desc-l {
      display: flex;
      align-items: center;

      .flow-desc-i {
        cursor: pointer;
        flex-shrink: 0;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0 22px;

        img {
          flex-shrink: 0;
          width: 20px;
          height: 20px;
        }

        .flow-desc-i-r {
          margin-left: 8px;
          display: flex;
          align-items: center;

          span {
            font-size: 12px;

            color: #c0c0c0;
          }

          &.active {
            span {
              color: #666;
            }
          }
        }
      }

      .flow-desc-i-l {
        flex-shrink: 0;
        width: 1px;
        height: 28px;
        background-color: #d7d7d7;
      }
    }

    .flow-desc-m {
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .flow-desc-r {
      display: flex;
      align-items: center;

      .flow-desc-r-i {
        cursor: pointer;
        display: flex;
        align-items: center;
        padding: 0 14px;

        img {
          flex-shrink: 0;
          width: 22px;
          height: 22px;
          margin-right: 6px;
        }

        .flow-desc-r-im {
          display: flex;
          align-items: center;

          span {
            font-size: 12px;
            color: #a7a7a7;
          }

          &.active {
            span {
              color: #2883fb;
            }
          }
        }
      }

      .flow-desc-r-l {
        flex-shrink: 0;
        width: 1px;
        height: 28px;
        background-color: #d7d7d7;
      }
    }
  }

  .logic-flow-main {
    width: 100%;
    height: calc(100% - 56px);
    position: relative;
    outline: none;

    .logic-flow-l {
      position: absolute;
      top: 0;
      left: 0;
      flex-shrink: 0;
      width: 210px;
      height: calc(100% - 0px);
      overflow: hidden;
      overflow-y: scroll;
      box-sizing: content-box;
      -webkit-box-align: stretch;
      align-items: stretch;
      background: rgb(255, 255, 255);
      z-index: 4;
      border-right: 1px solid #e0e0e0;
    }

    .logic-flow-m {
      width: 100%;
      height: 100%;
    }

    .logic-flow-r {
      width: 400px;
      height: calc(100% - 10px);
      background: rgb(255, 255, 255);
      position: absolute;
      top: 0;
      right: 0;
      z-index: 2;
      border: 1px solid #dddddd;

      .logic-flow-rt {
        width: 100%;
        height: calc(100% - 220px);
        overflow: hidden;
        overflow-y: scroll;
      }

      .logic-flow-rm {
        width: 760px;
        height: 427px;
        position: absolute;
        bottom: 10px;
        z-index: 111;
        overflow: hidden;

        &.show {
          right: 400px;
          transform: scale(1);
          transition: all 0.5s;
        }

        &.hide {
          right: 0;
          transform: scale(0.526);
          transform-origin: right bottom;
          transition: all 0.5s;
        }

        .showViewVisible {
          width: 30px;
          height: 30px;
          cursor: pointer;
          background: rgba(255, 255, 255, 0.1);
          position: absolute;
          top: 0;
          right: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 666;

          img {
            flex-shrink: 0;
            width: 18px;
            height: 18px;
          }
        }
      }
    }

    .node-menu-condition {
      position: absolute;
      // height: 32px;

      .node-menu-c-m {
        display: flex;
        align-items: center;
        justify-content: flex-end;

        .node-menu-item {
          cursor: pointer;
          flex-shrink: 0;
          width: 12px;
          height: 12px;
          margin-right: 16px;
          display: flex;
          align-items: center;
          justify-content: center;

          img {
            width: 100%;
            height: 100%;
          }
        }
      }

      .node-menu-transform {
        cursor: pointer;
        position: absolute;
        top: 0;
        left: 55px;
        width: 180px;
        padding: 12px 12px;
        background-color: #1e1e1e;
        border-radius: 4px;

        .node-menu-transform-t {
          width: 100%;
          margin-bottom: 10px;

          span {
            font-size: 12px;
            color: #bbbbbb;
          }
        }

        .node-menu-transform-d {
          width: 100%;
          margin-bottom: 6px;
        }

        .node-menu-transform-m {
          width: 100%;
          height: 200px;
          overflow: hidden;
          overflow-y: scroll;

          .node-menu-transform-mi {
            width: calc(100% - 10px);
            padding: 9px 10px;
            display: flex;
            align-items: center;

            img {
              flex-shrink: 0;
              width: 18px;
              height: 18px;
              margin-right: 6px;
            }

            .node-menu-transform-mil {
              span {
                font-size: 12px;
                color: #bbbbbb;
              }
            }
          }
        }
      }
    }
  }
}
</style>
