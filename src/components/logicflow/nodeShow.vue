<template>
  <div class="node-show">
    <!-- 告警 -->
    <template v-if="$store.getters.flow.activeElement.type == 'warning'">
      <warning-view></warning-view>
    </template>
    <!-- 提示 -->
    <template v-if="$store.getters.flow.activeElement.type == 'alert'">
      <alert-view></alert-view>
    </template>
    <!-- 消息 -->
    <template v-if="$store.getters.flow.activeElement.type == 'message'">
      <message-view></message-view>
    </template>
    <!-- 标题+内容 -->
    <template v-if="$store.getters.flow.activeElement.type == 'content'">
      <content-view></content-view>
    </template>
    <!-- 标题+多媒体 -->
    <template v-if="$store.getters.flow.activeElement.type == 'multimedia'">
      <multimedia-view></multimedia-view>
    </template>
    <!-- 标题+图片 -->
    <template v-if="$store.getters.flow.activeElement.type == 'picture'">
      <picture-view></picture-view>
    </template>
    <!-- 标题+视频 -->
    <template v-if="$store.getters.flow.activeElement.type == 'videotape'">
      <videotape-view></videotape-view>
    </template>
    <!-- 标题+内容+多媒体 -->
    <template v-if="$store.getters.flow.activeElement.type == 'content_multimedia'
      ">
      <content-multimedia-view></content-multimedia-view>
    </template>
    <!-- 标题+内容+图片 -->
    <template v-if="$store.getters.flow.activeElement.type == 'content_picture'">
      <content-picture-view></content-picture-view>
    </template>
    <!-- 标题+内容+视频 -->
    <template v-if="$store.getters.flow.activeElement.type == 'content_video'">
      <content-video-view></content-video-view>
    </template>
    <!-- 标题+PDF -->
    <template v-if="$store.getters.flow.activeElement.type == 'pdf'">
      <pdf-view></pdf-view>
    </template>
    <!-- IOT -->
    <template v-if="$store.getters.flow.activeElement.type == 'iot'">
      <iot-view></iot-view>
    </template>
    <!-- 文本（录音） -->
    <template v-if="$store.getters.flow.activeElement.type == 'audio'">
      <audio-view></audio-view>
    </template>
    <!-- 数字 -->
    <template v-if="$store.getters.flow.activeElement.type == 'num_input'">
      <num-input-view></num-input-view>
    </template>
    <!-- 单选 -->
    <template v-if="$store.getters.flow.activeElement.type == 'single_option'">
      <single-option-view></single-option-view>
    </template>
    <!-- 单选 + 多媒体 -->
    <template v-if="$store.getters.flow.activeElement.type ==
      'single_option_multimedia'
      ">
      <single-option-multimedia-view></single-option-multimedia-view>
    </template>
    <!-- 多选 -->
    <template v-if="$store.getters.flow.activeElement.type == 'multi_option'">
      <multi-option-view></multi-option-view>
    </template>
    <template v-if="$store.getters.flow.activeElement.type ==
      'multi_option_multimedia'
      ">
      <multi-option-multimedia-view></multi-option-multimedia-view>
    </template>
    <!-- 判断 -->
    <template v-if="$store.getters.flow.activeElement.type == 'yes_or_no'">
      <yes-or-no-view></yes-or-no-view>
    </template>
    <!-- 判断 + 多媒体 -->
    <template v-if="$store.getters.flow.activeElement.type == 'yes_or_no_multimedia'
      ">
      <yes-or-no-multimedia-view></yes-or-no-multimedia-view>
    </template>
    <!-- 拍照 -->
    <template v-if="$store.getters.flow.activeElement.type == 'photo'">
      <photo-view></photo-view>
    </template>
    <!-- 录像 -->
    <template v-if="$store.getters.flow.activeElement.type == 'video'">
      <video-view></video-view>
    </template>
    <!-- 位置上报 -->
    <template v-if="$store.getters.flow.activeElement.type == 'location_report'">
      <location-report-view></location-report-view>
    </template>
    <!-- 测温 -->
    <template v-if="$store.getters.flow.activeElement.type == 'temperature_collect'
      ">
      <temperature-collect-view></temperature-collect-view>
    </template>
    <template v-if="$store.getters.flow.activeElement.type == 'location_map'">
      <location-map-view></location-map-view>
    </template>
    <!-- AI组件 -->
    <!-- 铭牌识别 -->
    <template v-if="$store.getters.flow.activeElement.type == 'brand_recognition'">
      <brand-recognition-view></brand-recognition-view>
    </template>
    <!-- 扫码 -->
    <template v-if="$store.getters.flow.activeElement.type == 'scan_code'">
      <scan-code-view></scan-code-view>
    </template>
    <!-- ar识图 -->
    <template v-if="$store.getters.flow.activeElement.type == 'ar_recognition'">
      <ar-recognition-view></ar-recognition-view>
    </template>
  </div>
</template>
<script>

// 展示
import alertView from '@/components/flowViews/show/alert.vue'
import warningView from '@/components/flowViews/show/warning.vue'
import contentMultimediaView from '@/components/flowViews/show/content_multimedia.vue'
import contentPictureView from '@/components/flowViews/show/content_picture.vue'
import contentVideoView from '@/components/flowViews/show/content_video.vue'
import contentView from '@/components/flowViews/show/content.vue'
import messageView from '@/components/flowViews/show/message.vue'
import multimediaView from '@/components/flowViews/show/multimedia.vue'
import pictureView from '@/components/flowViews/show/picture.vue'
import videotapeView from '@/components/flowViews/show/videotape.vue'
import pdfView from '@/components/flowViews/show/pdf.vue'
import iotView from '@/components/flowViews/show/iot.vue'
// 输入
import audioView from '@/components/flowViews/input/audio.vue'
import multiOptionView from '@/components/flowViews/input/multi_option.vue'
import multiOptionMultimediaView from '@/components/flowViews/input/multi_option_multimedia.vue'
import numInputView from '@/components/flowViews/input/num_input.vue'
import photoView from '@/components/flowViews/input/photo.vue'
import singleOptionView from '@/components/flowViews/input/single_option.vue'
import singleOptionMultimediaView from '@/components/flowViews/input/single_option_multimedia.vue'
import videoView from '@/components/flowViews/input/video.vue'
import yesOrNoView from '@/components/flowViews/input/yes_or_no.vue'
import yesOrNoMultimediaView from '@/components/flowViews/input/yes_or_no_multimedia.vue'
import locationReportView from '@/components/flowViews/input/location_report.vue'
import locationMapView from '@/components/flowViews/input/location_map.vue'
import temperatureCollectView from '@/components/flowViews/input/temperature_collect.vue'
// AI
import brandRecognitionView from '@/components/flowViews/ai/brand_recognition.vue'
import scanCodeView from '@/components/flowViews/ai/scan_code.vue'
import arRecognitionView from '@/components/flowViews/ai/ar_recognition.vue'
export default {
  name: 'nodeShowView',
  data() {
    return {

    }
  },
  components: {
    alertView,
    contentMultimediaView,
    contentPictureView,
    contentVideoView,
    contentView,
    messageView,
    multimediaView,
    pictureView,
    videotapeView,
    pdfView,
    warningView,
    audioView,
    multiOptionView,
    multiOptionMultimediaView,
    numInputView,
    photoView,
    singleOptionView,
    singleOptionMultimediaView,
    videoView,
    yesOrNoView,
    yesOrNoMultimediaView,
    locationReportView,
    locationMapView,
    brandRecognitionView,
    temperatureCollectView,
    iotView,
    scanCodeView,
    arRecognitionView
  },
  methods: {

  }
}
</script>
<style lang="scss" scoped>
.node-show {
  width: 100%;
  height: 100%;
}
</style>
