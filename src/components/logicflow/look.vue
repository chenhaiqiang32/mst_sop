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

        <!-- 适应 -->
        <div class="flow-desc-i" @click="handleTranslateCenter">
          <img :src="require('@/assets/flow/menu/ic_5.png')" alt="" />
          <div class="flow-desc-i-r active">
            <span>{{ $t("m.m406") }}</span>
          </div>
        </div>
        <div class="flow-desc-i-l"></div>
        <!-- 放大/缩小 -->
        <div class="flow-desc-i" @click="handleZoom(false)">
          <img :src="require('@/assets/flow/menu/ic_3.png')" alt="" />
        </div>
        <div class="flow-desc-i" @click="handleZoom(true)">
          <img :src="require('@/assets/flow/menu/ic_4.png')" alt="" />
        </div>
        <!-- 美化 -->
        <!-- <div class="flow-desc-i" @click="handleBeautifyNode">
          <img :src="require('@/assets/flow/menu/ic_6.png')" alt="">
          <div class="flow-desc-i-r active">
            <span>{{ $t('m.m407') }}</span>
          </div>
        </div> -->
      </div>
      <div class="flow-desc-m"></div>
      <div class="flow-desc-r">
        <!-- GPS定位 -->
        <!-- <div class="flow-desc-r-i">
          <template v-if="$store.getters.flow.flowData.gpsRequire == 1">
            <img
              :src="require('@/assets/flow/menu/ic_positioning_s.png')"
              alt=""
            />
            <div class="flow-desc-r-im active">
              <span>{{ $t("m.m412") }} : {{ $t("m.m411") }}</span>
            </div>
          </template>
          <template v-else>
            <img
              :src="require('@/assets/flow/menu/ic_positioning.png')"
              alt=""
            />
            <div class="flow-desc-r-im">
              <span>{{ $t("m.m412") }} : {{ $t("m.m409") }}</span>
            </div>
          </template>
        </div> -->
        <div class="flow-desc-r-l"></div>
        <!-- 全局录像 -->
        <div class="flow-desc-r-i">
          <template v-if="$store.getters.flow.flowData.globalVideo == 1">
            <img
              :src="require('@/assets/flow/menu/ic_picture_recording_s.png')"
              alt=""
            />
            <div class="flow-desc-r-im active">
              <span>{{ $t("m.m410") }} : {{ $t("m.m411") }}</span>
            </div>
          </template>
          <template v-else>
            <img
              :src="require('@/assets/flow/menu/ic_picture_recording.png')"
              alt=""
            />
            <div class="flow-desc-r-im">
              <span>{{ $t("m.m410") }} : {{ $t("m.m409") }}</span>
            </div>
          </template>
        </div>
        <div class="flow-desc-r-l"></div>
        <!-- 流程交接 -->
        <div class="flow-desc-r-i">
          <template v-if="$store.getters.flow.flowData.executiveHandover == 1">
            <img
              :src="require('@/assets/flow/menu/ic_handover_s.png')"
              alt=""
            />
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
        <div class="flow-desc-r-i">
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
    <div class="logic-flow-main">
      <div class="logic-flow-m">
        <div class="logic-flow" ref="logicContainer"></div>
      </div>

      <!-- 嵌套流程显示区域 -->
      <div
        v-if="showChildFlow && childFlowData"
        class="logic-flow-child"
        :style="{
          left: childFlowPosition.x + 'px',
          top: childFlowPosition.y + 'px'
        }"
      >
        <div class="child-flow-inline">
          <div
            class="child-flow-inline-header"
            @mousedown="handleDragStart"
            @mousemove="handleDragMove"
            @mouseup="handleDragEnd"
            @mouseleave="handleDragEnd"
          >
            <span class="child-flow-inline-title">{{ childFlowData.sopName || '嵌套流程' }}</span>
            <div class="child-flow-close" @click="handleCloseChildFlow">
              <i class="el-icon-close"></i>
            </div>
          </div>
          <div class="child-flow-inline-content">
            <div class="child-flow-inline-panel">
              <div class="logic-flow">
                <div class="logic-flow-desc">
                  <div class="flow-desc-l">
                    <!-- 适应 -->
                    <div class="flow-desc-i" @click="handleChildFlowTranslateCenter">
                      <img :src="require('@/assets/flow/menu/ic_5.png')" alt="" />
                      <div class="flow-desc-i-r active">
                        <span>适应</span>
                      </div>
                    </div>
                    <div class="flow-desc-i-l"></div>
                    <!-- 放大/缩小 -->
                    <div class="flow-desc-i" @click="handleChildFlowZoom(false)">
                      <img :src="require('@/assets/flow/menu/ic_3.png')" alt="" />
                    </div>
                    <div class="flow-desc-i" @click="handleChildFlowZoom(true)">
                      <img :src="require('@/assets/flow/menu/ic_4.png')" alt="" />
                    </div>
                  </div>
                </div>
                <div class="logic-flow-main">
                  <div class="logic-flow-m">
                    <div class="logic-flow" ref="childLogicContainer"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- 右侧表单 -->
      <template
        v-if="
          $store.getters.flow.flowFormData &&
          $store.getters.flow.activeElement.type != 'start' &&
          $store.getters.flow.activeElement.type != 'end'
        "
      >
        <div class="logic-flow-r">
          <div class="logic-flow-rt wsl-hide-scroll">
            <node-form-look-view :lf="lf"></node-form-look-view>
          </div>
          <div
            class="logic-flow-rm"
            :class="$store.getters.flow.transformMiniScreen ? 'show' : 'hide'"
          >
            <div class="showViewVisible" @click="handleTransformNodeShowView">
              <img :src="require('@/assets/flow/fullScreen.png')" alt="" />
            </div>
            <node-show-view></node-show-view>
          </div>
        </div>
      </template>
    </div>

  </div>
</template>
<script>
import LogicFlow from '@logicflow/core';
import '@logicflow/core/dist/style/index.css';
import '@logicflow/extension/lib/style/index.css';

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

import nodeFormLookView from './nodeFormLook.vue';
import nodeShowView from './nodeShow.vue';
import { ObjectTrans, TemplateTrans, sleep } from '@/utils';
import { getChildFlow } from '@/api/flow';
export default {
  name: 'logicFlowView',
  data() {
    return {
      lf: null,
      activeNodes: [],
      activeEdges: [],
      nodeMenuConfig: {
        active: false,
        left: 0,
        top: 0,
        transformVisible: false
      },
      transformList: [],
      transformSearch: {
        condition: ''
      },
      undoActive: false,
      redoActive: false,
      beautifyStatus: null,
      childFlowData: null,
      showChildFlow: false,
      childLf: null,
      selectedImplantSopId: null,
      childFlowPosition: { x: 0, y: 0 },
      isDragging: false,
      dragStart: { x: 0, y: 0 }
    };
  },
  props: ['initData'],
  components: { nodeFormLookView, nodeShowView },
  created() {},
  mounted() {
    this.handleInitLogicFlow();
  },
  methods: {
    handleInitLogicFlow: function () {
      this.handleInitContentFontSize();
      this.lf = new LogicFlow({
        container: this.$refs.logicContainer,
        grid: false,
        background: {
          backgroundColor: '#f4f4f4'
        },
        snapline: false,
        adjustEdgeStartAndEnd: false,
        adjustEdge: false,
        hideAnchors: true,
        nodeTextEdit: false,
        edgeTextEdit: false,
        textEdit: false,
        edgeTextDraggable: true,
        outline: false,
        hoverOutline: false,
        nodeSelectedOutline: false,
        edgeSelectedOutline: false,
        keyboard: {
          enabled: false
        },
        plugins: [dagre]
      });

      this.handleRegisterNode();
      this.handleSetFlowConfig();

      this.$nextTick(() => {
        this.handleRenderFlowView(this.initData);
        this.handleFlowMonitor();

        this.beautifyStatus = this.$store.getters.flow.flowData.beautifyStatus == 1 ? 0 : 1;
        if (this.beautifyStatus != 1) {
          this.handleBeautifyNode();
        } else {
          this.handleTranslateCenter();
        }
      });
    },
    handleRenderFlowView: function (data) {
      // 验证数据结构
      if (!data) {
        data = { nodes: [], edges: [] };
      } else {
        // 确保数组类型
        if (!Array.isArray(data.nodes)) data.nodes = [];
        if (!Array.isArray(data.edges)) data.edges = [];

        // 过滤无效的边
        data.edges = data.edges.filter(edge => {
          if (!edge?.sourceNodeId || !edge?.targetNodeId) {
            console.warn('发现无效的边数据，已过滤:', edge);
            return false;
          }

          const sourceNode = data.nodes.find(node => node.id === edge.sourceNodeId);
          const targetNode = data.nodes.find(node => node.id === edge.targetNodeId);

          if (!sourceNode || !targetNode) {
            console.warn('边的源节点或目标节点不存在，已过滤:', {
              edge,
              sourceNode: !!sourceNode,
              targetNode: !!targetNode
            });
            return false;
          }

          return true;
        });
      }

      try {
        this.lf.render(data);
      } catch (error) {
        console.error('LogicFlow 渲染失败:', error);
        this.lf.render({ nodes: [], edges: [] });
      }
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
    handleFlowMonitor: function () {
      this.lf.on('selection:selected,node:click,edge:click', ({ data }) => {
        this.handleClickNode(data);
      });
      this.lf.on('node:contextmenu', ({ data, position }) => {
        console.log('node:contextmenu', data, position);
      });
      this.lf.on('blank:click', ({ data }) => {
        this.handleClearActiveElement();
        // 点击空白区域时关闭嵌套流程面板
        if (this.showChildFlow) {
          this.handleCloseChildFlow();
        }
      });
      this.lf.on('history:change', ({ data }) => {
        const { redoAble, undoAble } = data;
        this.undoActive = undoAble;
        this.redoActive = redoAble;
      });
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
    // 点击节点/线条
    handleClickNode: async function (node) {
      console.log('handleClickNode', node)
      if (!node) return false;
      this.$store.commit('flow/SET_FORMAUTOSAVE', false);
      this.handleSetActiveElement(node);

      // 处理节点选中状态
      this.handleNodeSelection(node);

      // 处理嵌套流程 - 只有点击才会显示
      if (node.type === 'implant_sop') {
        await this.handleShowChildFlow(node);
      }

      if (node.type !== 'sequence') {
        this.$store.commit('flow/SET_FLOWLINEDATA', null);
        // 节点
        const res = await this.$store.dispatch('step/getNode', {
          id: node.id
        });
        if (res.code != 200) {
          this.$message.error(res.msg);
          return false;
        }
        this.$nextTick(() => {
          const nodeFormData = TemplateTrans(node.type + '_template', res.data);
          this.$store.commit('flow/SET_FLOWFORMDATA', nodeFormData);
          this.$store.commit('flow/SET_FLOWTEMPLATEDATA', res.data.stepContent);
        });
      }
    },
    // 设置当前点击元素
    handleSetActiveElement: function (data) {
      this.$nextTick(() => {
        this.$store.commit('flow/SET_ACTIVEELEMENT', data);
      });
    },
    // 清除点击后功能按钮显示
    handleClearNodeMenu: function () {
      this.nodeMenuConfig = {
        active: false,
        top: 0,
        left: 0,
        transformVisible: false
      };
    },
    // 清除当前选中
    handleClearActiveElement: function () {
      this.activeEdges = [];
      this.activeNodes = [];
      this.$store.commit('flow/SET_FLOWFORMDATA', null);
      this.$store.commit('flow/SET_FLOWTEMPLATEDATA', null);
      this.$store.commit('flow/SET_ACTIVEELEMENT', null);

      // 清除嵌套流程选中状态
      this.selectedImplantSopId = null;

      // 清除选中效果
      this.clearImplantSopSelection();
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
      this.lf.extension.dagre &&
        this.lf.extension.dagre.layout({
          nodesep: 50,
          ranksep: 50
        });
      this.handleSopTemplateAutoSave();
    },
    async handleSopTemplateAutoSave() {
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

    // 处理嵌套流程显示
    async handleShowChildFlow(node) {
      try {
        // 如果已经显示了一个子流程，先关闭它
        if (this.showChildFlow) {
          this.handleCloseChildFlow();
        }

        const res = await getChildFlow({ id: node.id });
        if (res.code === 200) {
          this.childFlowData = res.data;
          this.showChildFlow = true;

          // 设置初始位置
          this.childFlowPosition = {
            x: 0,
            y: 0
          };

          // 初始化嵌套流程的 LogicFlow
          this.$nextTick(() => {
            this.handleInitChildLogicFlow();
          });
        } else {
          this.$message.error(res.msg || '获取嵌套流程失败');
        }
      } catch (error) {
        console.error('获取嵌套流程失败:', error);
        this.$message.error('获取嵌套流程失败');
      }
    },

    // 关闭嵌套流程面板
    handleCloseChildFlow() {
      this.showChildFlow = false;
      this.childFlowData = null;
      this.selectedImplantSopId = null;

      // 清除选中效果
      this.clearImplantSopSelection();

      // 清理 LogicFlow 实例
      if (this.childLf) {
        try {
          // 清空容器内容
          if (this.$refs.childLogicContainer) {
            this.$refs.childLogicContainer.innerHTML = '';
          }
        } catch (error) {
          console.warn('清理嵌套流程容器失败:', error);
        } finally {
          this.childLf = null;
        }
      }
    },

    // 初始化嵌套流程的 LogicFlow
    handleInitChildLogicFlow() {
      if (!this.$refs.childLogicContainer || !this.childFlowData.templateContent) {
        return;
      }

      // 创建嵌套流程的 LogicFlow 实例
      this.childLf = new LogicFlow({
        container: this.$refs.childLogicContainer,
        grid: false,
        background: {
          backgroundColor: '#f4f4f4'
        },
        snapline: false,
        adjustEdgeStartAndEnd: false,
        adjustEdge: false,
        hideAnchors: true,
        nodeTextEdit: false,
        edgeTextEdit: false,
        textEdit: false,
        edgeTextDraggable: true,
        outline: false,
        hoverOutline: false,
        nodeSelectedOutline: false,
        edgeSelectedOutline: false,
        keyboard: {
          enabled: false
        },
        plugins: [dagre]
      });

      // 注册节点
      this.handleRegisterChildNode();

      // 设置流程配置
      this.childLf.setDefaultEdgeType('sequence');

      // 渲染流程
      this.childLf.render(this.childFlowData.templateContent);

      // 自动适应
      this.handleChildFlowTranslateCenter();
    },

    // 注册嵌套流程的节点
    handleRegisterChildNode() {
      if (!this.childLf) return;

      registerStart(this.childLf);
      registerEnd(this.childLf);
      registerWarning(this.childLf);
      registerAlert(this.childLf);
      registerMessage(this.childLf);
      registerContent(this.childLf);
      registerMultimedia(this.childLf);
      registerPicture(this.childLf);
      registerVideotape(this.childLf);
      registerContentVideo(this.childLf);
      registerContentMultimedia(this.childLf);
      registerContentPicture(this.childLf);
      registerPdf(this.childLf);
      registerIot(this.childLf);
      registerImplantSop(this.childLf);
      registerAudio(this.childLf);
      registerNumInput(this.childLf);
      registerSingleOption(this.childLf);
      registerMultiOption(this.childLf);
      registerYesOrNo(this.childLf);
      registerPhoto(this.childLf);
      registerVideo(this.childLf);
      registerLocationReport(this.childLf);
      registerLocationMap(this.childLf);
      registerArRecognition(this.childLf);
      registerBrandRecognition(this.childLf);
      registerScanCode(this.childLf);
      registerTemperatureCollect(this.childLf);
      this.childLf.register(sequence);
    },

    // 嵌套流程适应
    handleChildFlowTranslateCenter() {
      if (this.childLf) {
        this.childLf.graphModel.transformModel.resetZoom();
        this.childLf.graphModel.translateCenter();
      }
    },

    // 嵌套流程缩放
    handleChildFlowZoom(type) {
      if (this.childLf) {
        this.childLf.zoom(type);
      }
    },

    // 处理节点选中状态
    handleNodeSelection(node) {
      if (node.type === 'implant_sop') {
        // 如果点击的是 implant_sop 节点，设置选中状态
        this.selectedImplantSopId = node.id;
        // 为选中的节点添加选中效果
        this.updateImplantSopSelection();
      } else {
        // 如果点击的是其他类型节点，清除嵌套流程选中状态
        this.selectedImplantSopId = null;
        // 清除所有节点的选中效果
        this.clearImplantSopSelection();
      }
    },

    // 更新 implant_sop 节点的选中效果
    updateImplantSopSelection() {
      if (!this.lf) return;

      // 获取所有节点数据
      const graphData = this.lf.getGraphData();

      graphData.nodes.forEach(nodeData => {
        if (nodeData.type === 'implant_sop') {
          const nodeModel = this.lf.getNodeModelById(nodeData.id);
          if (nodeModel) {
            if (nodeData.id === this.selectedImplantSopId) {
              // 为选中的节点添加选中样式
              nodeModel.setAttributes({
                stroke: '#ff6b6b',
                strokeWidth: 3,
                shadowColor: '#ff6b6b',
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowOffsetY: 0
              });
            } else {
              // 为未选中的节点恢复默认样式
              nodeModel.setAttributes({
                stroke: '#667eea',
                strokeWidth: 2,
                shadowColor: 'transparent',
                shadowBlur: 0,
                shadowOffsetX: 0,
                shadowOffsetY: 0
              });
            }
          }
        }
      });
    },

    // 清除所有 implant_sop 节点的选中效果
    clearImplantSopSelection() {
      if (!this.lf) return;

      // 获取所有节点数据
      const graphData = this.lf.getGraphData();

      graphData.nodes.forEach(nodeData => {
        if (nodeData.type === 'implant_sop') {
          const nodeModel = this.lf.getNodeModelById(nodeData.id);
          if (nodeModel) {
            // 恢复默认样式
            nodeModel.setAttributes({
              stroke: '#667eea',
              strokeWidth: 2,
              shadowColor: 'transparent',
              shadowBlur: 0,
              shadowOffsetX: 0,
              shadowOffsetY: 0
            });
          }
        }
      });
    },

    // 开始拖动
    handleDragStart(event) {
      // 阻止默认行为
      event.preventDefault();

      // 设置拖动状态
      this.isDragging = true;

      // 记录开始位置
      this.dragStart = {
        x: event.clientX - this.childFlowPosition.x,
        y: event.clientY - this.childFlowPosition.y
      };

      // 添加全局事件监听
      document.addEventListener('mousemove', this.handleDragMove);
      document.addEventListener('mouseup', this.handleDragEnd);
    },

    // 拖动中
    handleDragMove(event) {
      if (!this.isDragging) return;

      // 计算新位置
      const newX = event.clientX - this.dragStart.x;
      const newY = event.clientY - this.dragStart.y;

      // 获取容器边界
      const container = this.$refs.logicContainer;
      if (container) {
        const containerRect = container.getBoundingClientRect();
        const panelWidth = 600;
        const panelHeight = 500; // 使用固定高度进行边界检查

        // 边界检查
        const boundedX = Math.max(0, Math.min(newX, containerRect.width - panelWidth));
        const boundedY = Math.max(0, Math.min(newY, containerRect.height - panelHeight));

        this.childFlowPosition = {
          x: boundedX,
          y: boundedY
        };
      } else {
        this.childFlowPosition = {
          x: newX,
          y: newY
        };
      }
    },

    // 结束拖动
    handleDragEnd() {
      this.isDragging = false;

      // 移除全局事件监听
      document.removeEventListener('mousemove', this.handleDragMove);
      document.removeEventListener('mouseup', this.handleDragEnd);
    }
  },
  beforeDestroy() {
    this.handleClearActiveElement();

    // 清理拖动事件监听器
    document.removeEventListener('mousemove', this.handleDragMove);
    document.removeEventListener('mouseup', this.handleDragEnd);

    // 清理嵌套流程实例
    if (this.childLf) {
      try {
        // 清空容器内容
        if (this.$refs.childLogicContainer) {
          this.$refs.childLogicContainer.innerHTML = '';
        }
      } catch (error) {
        console.warn('清理嵌套流程容器失败:', error);
      } finally {
        this.childLf = null;
      }
    }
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
      justify-content: flex-start;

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
      height: 32px;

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
          color: #bbbbbb !important;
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

  // 嵌套流程显示区域样式
  .logic-flow-child {
    position: absolute;
    width: 600px;
    height: calc(100% - 10px);
    background: #ffffff;
    border: 2px solid #667eea;
    border-radius: 8px;
    box-shadow: 0 4px 20px rgba(102, 126, 234, 0.2);
    z-index: 1000;
    animation: slideIn 0.3s ease-out;
    transition: box-shadow 0.2s ease;

    &:hover {
      box-shadow: 0 6px 25px rgba(102, 126, 234, 0.3);
    }

    .child-flow-inline {
      width: 100%;
      height: 100%;
      background: #ffffff;
      overflow: hidden;
      display: flex;
      flex-direction: column;

      .child-flow-inline-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 16px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border-bottom: 1px solid #e0e0e0;
        cursor: move;
        user-select: none;
        transition: background 0.2s ease;
        flex-shrink: 0;

        &:hover {
          background: linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%);
        }

        &:active {
          background: linear-gradient(135deg, #4e5bc6 0%, #5e3a7e 100%);
        }

        .child-flow-inline-title {
          font-size: 14px;
          font-weight: 600;
          color: white;
        }

        .child-flow-close {
          cursor: pointer;
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.2);
          transition: all 0.2s;

          &:hover {
            background: rgba(255, 255, 255, 0.3);
            transform: scale(1.1);
          }

          i {
            font-size: 12px;
            color: white;
          }
        }
      }

      .child-flow-inline-content {
        flex: 1;
        overflow: hidden;
        display: flex;
        flex-direction: column;

        .child-flow-inline-panel {
          width: 100%;
          flex: 1;
          display: flex;
          flex-direction: column;

          .logic-flow {
            width: 100%;
            flex: 1;
            display: flex;
            flex-direction: column;

            .logic-flow-desc {
              width: 100%;
              height: 40px;
              display: flex;
              align-items: center;
              justify-content: space-between;
              background-color: #fff;
              border-bottom: 1px solid #e0e0e0;
              flex-shrink: 0;

              .flow-desc-l {
                display: flex;
                align-items: center;
                justify-content: flex-start;

                .flow-desc-i {
                  cursor: pointer;
                  flex-shrink: 0;
                  height: 16px;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  padding: 0 12px;

                  img {
                    flex-shrink: 0;
                    width: 16px;
                    height: 16px;
                  }

                  .flow-desc-i-r {
                    margin-left: 6px;
                    display: flex;
                    align-items: center;

                    span {
                      font-size: 11px;
                      color: #666;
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
                  height: 20px;
                  background-color: #d7d7d7;
                }
              }
            }

            .logic-flow-main {
              width: 100%;
              flex: 1;
              position: relative;
              outline: none;

              .logic-flow-m {
                width: 100%;
                height: 100%;

                .logic-flow {
                  width: 100%;
                  height: 100%;
                }
              }
            }
          }
        }
      }
    }
  }

  @keyframes slideInRight {
    from {
      opacity: 0;
      transform: translateX(100%);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateY(-20px) scale(0.95);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
}
</style>
