<template>
  <div class="node-form">
    <template v-if="$store.getters.flow.activeElement.type == 'sequence'">
      <line-view ref="lineRef" :lf="lf"></line-view>
    </template>
    <!-- 告警 -->
    <template v-if="$store.getters.flow.activeElement.type == 'warning'">
      <warning-view :lf="lf"></warning-view>
    </template>
    <!-- 提示 -->
    <template v-if="$store.getters.flow.activeElement.type == 'alert'">
      <alert-view :lf="lf"></alert-view>
    </template>
    <!-- 消息 -->
    <template v-if="$store.getters.flow.activeElement.type == 'message'">
      <message-view :lf="lf"></message-view>
    </template>
    <!-- 内容 -->
    <template v-if="$store.getters.flow.activeElement.type == 'content'">
      <content-view :lf="lf"></content-view>
    </template>
    <!-- 多媒体 -->
    <template v-if="$store.getters.flow.activeElement.type == 'multimedia'">
      <multimedia-view :lf="lf"></multimedia-view>
    </template>
    <!-- 图片 -->
    <template v-if="$store.getters.flow.activeElement.type == 'picture'">
      <picture-view :lf="lf"></picture-view>
    </template>
    <!-- 视频 -->
    <template v-if="$store.getters.flow.activeElement.type == 'videotape'">
      <videotape-view :lf="lf"></videotape-view>
    </template>
    <!-- 内容+多媒体 -->
    <template v-if="$store.getters.flow.activeElement.type == 'content_multimedia'">
      <content-multimedia-view :lf="lf"></content-multimedia-view>
    </template>
    <!-- 内容+视频 -->
    <template v-if="$store.getters.flow.activeElement.type == 'content_video'">
      <content-video-view :lf="lf"></content-video-view>
    </template>
    <!-- 内容+图片 -->
    <template v-if="$store.getters.flow.activeElement.type == 'content_picture'">
      <content-picture-view :lf="lf"></content-picture-view>
    </template>
    <!-- PDF -->
    <template v-if="$store.getters.flow.activeElement.type == 'pdf'">
      <pdf-view :lf="lf"></pdf-view>
    </template>
    <!-- IOT -->
    <template v-if="$store.getters.flow.activeElement.type == 'iot'">
      <iot-view :lf="lf"></iot-view>
    </template>
    <!-- 嵌套流程 -->
    <template v-if="$store.getters.flow.activeElement.type == 'implant_sop'">
      <implant-sop-view :lf="lf"></implant-sop-view>
    </template>
    <!-- 输入类 -->
    <!-- Audio-文本（语音） -->
    <template v-if="$store.getters.flow.activeElement.type == 'audio'">
      <audio-view :lf="lf"></audio-view>
    </template>
    <!-- 数字输入 -->
    <template v-if="$store.getters.flow.activeElement.type == 'num_input'">
      <num-input-view :lf="lf"></num-input-view>
    </template>
    <!-- 单选 -->
    <template v-if="$store.getters.flow.activeElement.type == 'single_option'">
      <single-option-view :lf="lf"></single-option-view>
    </template>
    <!-- 多选 -->
    <template v-if="$store.getters.flow.activeElement.type == 'multi_option'">
      <multi-option-view :lf="lf"></multi-option-view>
    </template>
    <!-- 判断 -->
    <template v-if="$store.getters.flow.activeElement.type == 'yes_or_no'">
      <yes-or-no-view :lf="lf"></yes-or-no-view>
    </template>
    <!-- 拍照 -->
    <template v-if="$store.getters.flow.activeElement.type == 'photo'">
      <photo-view :lf="lf"></photo-view>
    </template>
    <!-- 录像 -->
    <template v-if="$store.getters.flow.activeElement.type == 'video'">
      <video-view :lf="lf"></video-view>
    </template>
    <!-- 位置上传 -->
    <template v-if="$store.getters.flow.activeElement.type == 'location_report'">
      <location-report-view :lf="lf"></location-report-view>
    </template>
    <!-- 位置上传 -->
    <template v-if="$store.getters.flow.activeElement.type == 'temperature_collect'">
      <temperature-collect-vue></temperature-collect-vue>
    </template>
    <!-- 位置映射 -->
    <template v-if="$store.getters.flow.activeElement.type == 'location_map'">
      <location-map-view :lf="lf"></location-map-view>
    </template>
    <!-- AI类 -->
    <!-- AR识别 -->
    <template v-if="$store.getters.flow.activeElement.type == 'ar_recognition'">
      <ar-recognition-view :lf="lf"></ar-recognition-view>
    </template>
    <!-- 铭牌识别 -->
    <template v-if="$store.getters.flow.activeElement.type == 'brand_recognition'">
      <brand-recognition-view :lf="lf"></brand-recognition-view>
    </template>
    <!-- 扫码 -->
    <template v-if="$store.getters.flow.activeElement.type == 'scan_code'">
      <scan-code-view :lf="lf"></scan-code-view>
    </template>
  </div>
</template>
<script>
import { FormTransTemplate, ObjectTrans, sleep } from '@/utils'
import lineView from '@/components/flowForm/formLook/general/line.vue'
// 展示类
import warningView from '@/components/flowForm/formLook/show/warning.vue'
import alertView from '@/components/flowForm/formLook/show/alert.vue'
import messageView from '@/components/flowForm/formLook/show/message.vue'
import contentView from '@/components/flowForm/formLook/show/content.vue'
import multimediaView from '@/components/flowForm/formLook/show/multimedia.vue'
import pictureView from '@/components/flowForm/formLook/show/picture.vue'
import videotapeView from '@/components/flowForm/formLook/show/videotape.vue'
import contentMultimediaView from '@/components/flowForm/formLook/show/content_multimedia.vue'
import contentVideoView from '@/components/flowForm/formLook/show/content_video.vue'
import contentPictureView from '@/components/flowForm/formLook/show/content_picture.vue'
import pdfView from '@/components/flowForm/formLook/show/pdf.vue'
import iotView from '@/components/flowForm/formLook/show/iot.vue'
import implantSopView from '@/components/flowForm/formLook/show/implant_sop.vue'
// 输入类
import audioView from '@/components/flowForm/formLook/input/audio.vue'
import numInputView from '@/components/flowForm/formLook/input/num_input.vue'
import singleOptionView from '@/components/flowForm/formLook/input/single_option.vue'
import multiOptionView from '@/components/flowForm/formLook/input/multi_option.vue'
import yesOrNoView from '@/components/flowForm/formLook/input/yes_or_no.vue'
import photoView from '@/components/flowForm/formLook/input/photo.vue'
import videoView from '@/components/flowForm/formLook/input/video.vue'
import locationReportView from '@/components/flowForm/formLook/input/location_report.vue'
import locationMapView from '@/components/flowForm/formLook/input/location_map.vue'
import temperatureCollectVue from '@/components/flowForm/formLook/input/temperature_collect.vue'
// AI类
import arRecognitionView from '@/components/flowForm/formLook/ai/ar_recognition.vue'
import brandRecognitionView from '@/components/flowForm/formLook/ai/brand_recognition.vue'
import scanCodeView from '@/components/flowForm/formLook/ai/scan_code.vue'
export default {
  name: 'nodeFormView',
  props: ['lf'],
  data() {
    return {
    }
  },
  watch: {
  },
  components: {
    lineView,
    warningView,
    alertView,
    messageView,
    contentView,
    multimediaView,
    pictureView,
    videotapeView,
    contentVideoView,
    contentMultimediaView,
    contentPictureView,
    pdfView,
    iotView,
    implantSopView,
    audioView,
    numInputView,
    singleOptionView,
    multiOptionView,
    yesOrNoView,
    photoView,
    videoView,
    locationReportView,
    locationMapView,
    temperatureCollectVue,
    arRecognitionView,
    brandRecognitionView,
    scanCodeView
  },
  methods: {}
}
</script>
<style lang="scss" scoped>
.node-form {
  width: 100%;
  height: 100%;
}
</style>
