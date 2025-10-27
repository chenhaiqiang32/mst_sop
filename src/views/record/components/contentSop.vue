<template>
  <div class="main-body">
    <div class="main-top">
      <h1>{{ $t('m.m284') }}</h1>
    </div>
    <el-row :gutter="rowGutter">
      <el-col :span="4" class="col-label">
        <span>{{ $t('m.m85') }}:</span>
      </el-col>
      <el-col :span="8" class="col-value">
        <span>{{ !detailData.sopName ? '-' : detailData.sopName }}</span>
      </el-col>
      <el-col :span="4" class="col-label">
        <span>{{ $t('m.m262') }}:</span>
      </el-col>
      <el-col :span="8" class="col-value">
        <span>{{ $t('m.m285') }}</span>
      </el-col>
    </el-row>
    <el-row :gutter="rowGutter">
      <el-col :span="4" class="col-label">
        <span>{{ $t('m.m274') }}:</span>
      </el-col>
      <el-col :span="8" class="col-value">
        <span>{{
          !detailData.operatorName ? '-' : detailData.operatorName
          }}</span>
      </el-col>
      <el-col :span="4" class="col-label">
        <span>{{ $t('m.m90') }}:</span>
      </el-col>
      <el-col :span="8" class="col-value">
        <span>{{
          !detailData.elapsedTime ? '-' : detailData.elapsedTime
          }}</span>
      </el-col>
    </el-row>
    <el-row :gutter="rowGutter">
      <el-col :span="4" class="col-label">
        <span>{{ $t('m.m86') }}:</span>
      </el-col>
      <el-col :span="8" class="col-value">
        <span>{{
          !detailData.realStartTime ? '-' : detailData.realStartTime
          }}</span>
      </el-col>
      <el-col :span="4" class="col-label">
        <span>{{ $t('m.m87') }}:</span>
      </el-col>
      <el-col :span="8" class="col-value">
        <span>{{
          !detailData.realEndTime ? '-' : detailData.realEndTime
          }}</span>
      </el-col>
    </el-row>
    <el-row :gutter="rowGutter">
      <el-col :span="4" class="col-label">
        <span>{{ $t('m.m275') }}:</span>
      </el-col>
      <el-col :span="8" class="col-value">
        <span>{{
          !detailData.nowDateTime ? '-' : detailData.nowDateTime
          }}</span>
      </el-col>
      <el-col :span="4" class="col-label">
        <span>{{ $t('m.m89') }}:</span>
      </el-col>
      <el-col :span="8" class="col-value">
        <span>{{
          !detailData.recordStatusStr ? '-' : detailData.recordStatusStr
          }}</span>
      </el-col>
    </el-row>
    <!-- 全局录像 -->
    <template v-if="detailData.globalVideo">
      <div class="task-desc marBot">
        <span>{{ $t('m.m47') }}：</span>
        <span class="linkItem" v-if="!detailData.videoSynthesisStatus">
          {{ $t('m.m327') }}
        </span>
        <a v-else class="linkItem" :href="detailData.playAddress" target="_blank">{{ $t('m.m282') }}</a>
      </div>
    </template>
    <!-- 任务描述 -->
    <div class="task-desc">
      <span>{{ $t('m.m276') }}：</span>
    </div>
    <div class="task-desc-main">
      <el-table border :data="detailData.stepRecords" style="width: 100%" :header-row-style="headerRowStyle">
        <el-table-column :label="$t('m.m277')" type="index" align="center" width="60">
        </el-table-column>
        <el-table-column :label="$t('m.m278')" prop="stepName" width="80" align="center">
        </el-table-column>
        <el-table-column :label="$t('m.m279')" prop="title" align="center">
        </el-table-column>
        <el-table-column :label="$t('m.m280')" align="center">
          <template slot-scope="scope">
            <template v-if="scope.row.templateKey == 'start_template' ||
              scope.row.templateKey == 'end_template'
            ">
              <span>-</span>
            </template>
            <template v-else>
              <span v-if="!scope.row.feedback">-</span>
              <div class="require-main column" v-else-if="scope.row.templateKey == 'single_option_template' ||
                scope.row.templateKey == 'multi_option_template' ||
                scope.row.templateKey == 'alert_template' ||
                scope.row.templateKey == 'warning_template' ||
                scope.row.templateKey == 'message_template' ||
                scope.row.templateKey == 'content_template' ||
                scope.row.templateKey == 'multimedia_template' ||
                scope.row.templateKey == 'content_multimedia_template' ||
                scope.row.templateKey == 'content_picture_template' ||
                scope.row.templateKey == 'content_video_template' ||
                scope.row.templateKey == 'videotape_template' ||
                scope.row.templateKey == 'picture_template' ||
                scope.row.templateKey == 'pdf_template' ||
                scope.row.templateKey == 'scan_code_template' ||
                scope.row.templateKey == 'ar_recognition_template' ||
                scope.row.templateKey == 'brand_recognition_template'
              ">
                <div class="require-m-i" v-for="(item, index) in scope.row.feedback" :key="index">
                  <p :class="showFeedbackCss(item)">{{ item.label }}</p>
                </div>
              </div>
              <div class="require-main" v-else-if="scope.row.templateKey == 'num_input_template'">
                <div class="require-m-i">
                  <p :class="showFeedbackCss(scope.row.feedback)">{{ scope.row.feedback.numValue }} {{
                    scope.row.feedback.unit }}</p>
                </div>
              </div>
              <div class="require-main" v-else-if="scope.row.templateKey == 'yes_or_no_template'">
                <span>{{ scope.row.feedback }}</span>
              </div>
              <div class="require-main" v-else-if="scope.row.templateKey == 'location_report_template'">
                <span>{{ showLocation(scope.row.feedback) }}</span>
              </div>
              <div class="require-main" v-else-if="scope.row.templateKey == 'location_map_template'">
                <span>{{ showLocationMap(scope.row.feedback) }}</span>
              </div>
              <div class="require-main" v-else-if="scope.row.templateKey == 'temperature_collect_template'
              ">
                <span>{{ scope.row.feedback ? scope.row.feedback.collect : '' }}</span>
              </div>
              <div class="require-main" v-else-if="scope.row.templateKey == 'iot_template'">
                <span>{{ scope.row.feedback }}</span>
              </div>
              <div class="require-main" v-else-if="scope.row.templateKey == 'audio_template'">
                <span>{{ scope.row.audioContent }}</span>
              </div>
            </template>
          </template>
        </el-table-column>
        <el-table-column label="流程反馈" align="center" width="120">
          <template slot-scope="scope">
            <div v-if="scope.row.feedbackContent && scope.row.feedbackContent.length > 0" class="feedback-content">
              <div v-for="(item, index) in scope.row.feedbackContent" :key="`feedback_${index}`" class="feedback-item">
                <!-- <template v-if="item.type === 'image'">
                  <img :src="item.url" alt="反馈图片" class="feedback-img" @click="previewImage(item.url)" />
                </template>
                <template v-else-if="item.type === 'video'">
                  <a :href="item.url" target="_blank" class="feedback-link">{{ $t('m.m282') }}</a>
                </template>
                <template v-else-if="item.type === 'audio'">
                  <a :href="item.url" target="_blank" class="feedback-link">{{ $t('m.m283') }}</a>
                </template> -->
              </div>
            </div>
            <span v-else>-</span>
          </template>
        </el-table-column>
        <el-table-column :label="$t('m.m432')" align="center" width="90">
          <template slot-scope="scope">
            <div class="require-main column" v-if="scope.row.templateKey == 'single_option_template' ||
              scope.row.templateKey == 'multi_option_template' ||
              scope.row.templateKey == 'alert_template' ||
              scope.row.templateKey == 'warning_template' ||
              scope.row.templateKey == 'message_template' ||
              scope.row.templateKey == 'content_template' ||
              scope.row.templateKey == 'multimedia_template' ||
              scope.row.templateKey == 'content_multimedia_template' ||
              scope.row.templateKey == 'content_picture_template' ||
              scope.row.templateKey == 'content_video_template' ||
              scope.row.templateKey == 'videotape_template' ||
              scope.row.templateKey == 'picture_template' ||
              scope.row.templateKey == 'pdf_template' ||
              scope.row.templateKey == 'scan_code_template' ||
              scope.row.templateKey == 'ar_recognition_template' ||
              scope.row.templateKey == 'brand_recognition_template'
            ">
              <div class="require-m-i" v-for="(item, index) in scope.row.feedback" :key="`attr_${index}`">
                <p>{{ showFeedbackAttr(item) }}</p>
              </div>
            </div>
            <div class="require-main" v-else-if="scope.row.templateKey == 'num_input_template'">
              <div class="require-m-i">
                <p>{{ showFeedbackAttr(scope.row.feedback) }}</p>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column :label="$t('m.m88')" prop="stepOperatorName" align="center" width="80">
        </el-table-column>
        <el-table-column :label="$t('m.m86')" prop="startTime" align="center" width="140">
        </el-table-column>
        <el-table-column :label="$t('m.m87')" prop="endTime" align="center" width="140">
        </el-table-column>
        <el-table-column :label="$t('m.m90')" prop="elapsedTime" align="center" width="65">
        </el-table-column>
      </el-table>
    </div>
    <!--  -->
    <div class="task-desc-item" v-for="(item, index) in detailData.stepRecords" :key="`task_desc${index}`">
      <div class="task-desc-i-t">
        <span>{{ $t('m.m277') }}{{ index + 1 }}
          {{ !item.stepName ? '-' : item.stepName }}
          {{ $t('m.m281') }}(1)</span>
      </div>
      <div class="task-desc-i-m">
        <el-table :key="`task_i_table${index}`" border :data="handleGetTaskNode(item)" style="width: 100%"
          :header-row-style="headerRowStyle">
          <el-table-column :label="$t('m.m279')" prop="title" align="center">
          </el-table-column>
          <el-table-column :label="$t('m.m280')" align="center">
            <template slot-scope="scope">
              <template v-if="scope.row.templateKey == 'start_template' ||
                scope.row.templateKey == 'end_template'
              ">
                <span>-</span>
              </template>
              <template v-else>
                <span v-if="!scope.row.feedback">-</span>
                <div class="require-main column" v-else-if="scope.row.templateKey == 'single_option_template' ||
                  scope.row.templateKey == 'multi_option_template' ||
                  scope.row.templateKey == 'alert_template' ||
                  scope.row.templateKey == 'warning_template' ||
                  scope.row.templateKey == 'message_template' ||
                  scope.row.templateKey == 'content_template' ||
                  scope.row.templateKey == 'multimedia_template' ||
                  scope.row.templateKey == 'content_multimedia_template' ||
                  scope.row.templateKey == 'content_picture_template' ||
                  scope.row.templateKey == 'content_video_template' ||
                  scope.row.templateKey == 'videotape_template' ||
                  scope.row.templateKey == 'picture_template' ||
                  scope.row.templateKey == 'pdf_template' ||
                  scope.row.templateKey == 'scan_code_template' ||
                  scope.row.templateKey == 'ar_recognition_template' ||
                  scope.row.templateKey == 'brand_recognition_template'
                ">
                  <div class="require-m-i" v-for="(item, index) in scope.row.feedback" :key="index">
                    <p :class="showFeedbackCss(item)">{{ item.label }}</p>
                  </div>
                </div>
                <div class="require-main" v-else-if="scope.row.templateKey == 'num_input_template'">
                  <div class="require-m-i">
                    <p :class="showFeedbackCss(scope.row.feedback)">{{ scope.row.feedback.numValue }} {{
                      scope.row.feedback.unit }}</p>
                  </div>
                </div>
                <div class="require-main" v-else-if="scope.row.templateKey == 'yes_or_no_template'">
                  <span>{{ scope.row.feedback }}</span>
                </div>
                <div class="require-main" v-else-if="scope.row.templateKey == 'location_report_template'
                ">
                  <span>{{ showLocation(scope.row.feedback) }}</span>
                </div>
                <div class="require-main" v-else-if="scope.row.templateKey == 'location_map_template'">
                  <span>{{ showLocationMap(scope.row.feedback) }}</span>
                </div>
                <div class="require-main" v-else-if="scope.row.templateKey == 'temperature_collect_template'
                ">
                  <span>{{ scope.row.feedback ? scope.row.feedback.collect : '' }}</span>
                </div>
                <div class="require-main" v-else-if="scope.row.templateKey == 'iot_template'">
                  <span>{{ scope.row.feedback }}</span>
                </div>
                <div class="require-main" v-else-if="scope.row.templateKey == 'audio_template'">
                  <span>{{ scope.row.audioContent }}</span>
                </div>
              </template>
            </template>
          </el-table-column>
          <el-table-column label="流程反馈" align="center" width="120">
            <template slot-scope="scope">
              <div v-if="scope.row.feedbackContent && scope.row.feedbackContent.length > 0" class="feedback-content">
                <div v-for="(item, index) in scope.row.feedbackContent" :key="`feedback_${index}`" class="feedback-item">
                  <!-- <template v-if="item.type === 'image'">
                    <img :src="item.url" alt="反馈图片" class="feedback-img" @click="previewImage(item.url)" />
                  </template>
                  <template v-else-if="item.type === 'video'">
                    <a :href="item.url" target="_blank" class="feedback-link">{{ $t('m.m282') }}</a>
                  </template>
                  <template v-else-if="item.type === 'audio'">
                    <a :href="item.url" target="_blank" class="feedback-link">{{ $t('m.m283') }}</a>
                  </template> -->
                </div>
              </div>
              <span v-else>-</span>
            </template>
          </el-table-column>
          <el-table-column :label="$t('m.m432')" align="center" width="90">
            <template slot-scope="scope">
              <div class="require-main column" v-if="scope.row.templateKey == 'single_option_template' ||
                scope.row.templateKey == 'multi_option_template' ||
                scope.row.templateKey == 'alert_template' ||
                scope.row.templateKey == 'warning_template' ||
                scope.row.templateKey == 'message_template' ||
                scope.row.templateKey == 'content_template' ||
                scope.row.templateKey == 'multimedia_template' ||
                scope.row.templateKey == 'content_multimedia_template' ||
                scope.row.templateKey == 'content_picture_template' ||
                scope.row.templateKey == 'content_video_template' ||
                scope.row.templateKey == 'videotape_template' ||
                scope.row.templateKey == 'picture_template' ||
                scope.row.templateKey == 'pdf_template' ||
                scope.row.templateKey == 'scan_code_template' ||
                scope.row.templateKey == 'ar_recognition_template' ||
                scope.row.templateKey == 'brand_recognition_template'
              ">
                <div class="require-m-i" v-for="(item, index) in scope.row.feedback" :key="`attr_${index}`">
                  <p>{{ showFeedbackAttr(item) }}</p>
                </div>
              </div>
              <div class="require-main" v-else-if="scope.row.templateKey == 'num_input_template'">
                <div class="require-m-i">
                  <p>{{ showFeedbackAttr(scope.row.feedback) }}</p>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column :label="$t('m.m88')" prop="stepOperatorName" align="center" width="80">
          </el-table-column>
          <el-table-column :label="$t('m.m86')" prop="startTime" align="center" width="140">
          </el-table-column>
          <el-table-column :label="$t('m.m87')" prop="endTime" align="center" width="140">
          </el-table-column>
          <el-table-column :label="$t('m.m90')" prop="elapsedTime" align="center" width="65">
          </el-table-column>
        </el-table>
        <!-- <template v-if="item.templateKey == 'photo_template'">
          <template v-for="(imgItem, imgIndex) in item.feedback">
            <img :src="imgItem.url" :key="`img_${imgIndex}`" alt="" />
          </template>
        </template> -->
        <!--  -->
        <!-- <template v-if="item.templateKey == 'video_template'">
          <div class="linkMain">
            <a class="linkItem" :href="item.playAddress" target="_blank">{{
              $t('m.m282')
              }}</a>
          </div>
        </template>
        <template v-if="item.templateKey == 'audio_template'">
          <div class="linkMain">
            <a class="linkItem" :href="item.playAddress" target="_blank">{{
              $t('m.m283')
            }}</a>
          </div>
        </template> -->
        <template
          v-if="item.templateKey == 'temperature_collect_template' && item.feedback.photos && item.feedback.photos.length > 0">
          <!-- <template v-for="(imgItem, imgIndex) in item.feedback.photos">
            <img :src="imgItem.url" :key="`img_photos_${imgIndex}`" alt="" />
          </template> -->
        </template>
        <template v-if="item.templateKey == 'temperature_collect_template' && item.feedback.videos && item.feedback.videos.length > 0">
          <div class="linkMain">
            <a class="linkItem" :href="item.playAddress" target="_blank">{{
              $t('m.m282')
              }}</a>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>
<script>
import { subFileName } from '@/utils/index'
export default {
  name: 'StatementView',
  components: {},
  props: ['detailData'],
  data() {
    return {
      base64Data: '',
      rowGutter: 20,
      headerRowStyle: {
        color: '#000000',
        fontSize: '16px'
      }
    }
  },
  mounted() { },
  methods: {
    previewImage: function (url) {
      // 使用 window.open 在新窗口中预览图片
      window.open(url, '_blank')
    },
    showFeedbackCss: function (item) {
      if (item.status === 1) {
        return 'normal'
      } else if (item.status === 0) {
        return 'error'
      } else {
        return ''
      }
    },
    showFeedbackAttr: function (item) {
      if (item.status === 1) {
        return `${this.$t('m.m167')}`
      } else if (item.status === 0) {
        return `${this.$t('m.m396')}`
      } else {
        return ''
      }
    },
    handleGetTaskNode: function (item) {
      const nowArr = []
      nowArr.push(item)
      return nowArr
    },
    showLocation: function (data) {
      const location = JSON.parse(data)
      return location.address
    },
    showLocationMap: function (data) {
      const location = JSON.parse(data)
      return location.locationName
    },
    showFileName: function (url) {
      return subFileName(url)
    },
    showFileUrl: function (row) {
      if (
        row.url &&
        (row.url.indexOf('http:') > -1 || row.url.indexOf('https:') > -1)
      ) {
        return row.url
      } else {
        return row.path
      }
    }
  }
}
</script>
<style lang="scss" scoped>
.main-body {
  width: calc(100% - 20px);
  height: calc(100% - 20px);
  padding: 10px;

  .main-top {
    margin-bottom: 40px;
    text-align: center;

    h1 {
      color: #000000;
    }
  }

  .el-row {
    margin-bottom: 20px;

    &:last-child {
      margin-bottom: 0;
    }

    .col-label {
      span {
        font-size: 20px;
        color: #000000;
        font-weight: bold;
      }
    }

    .col-value {
      span {
        font-size: 18px;
        color: #000000;
      }
    }
  }

  .task-desc {
    display: flex;
    align-items: center;

    span {
      font-size: 24px;
      font-weight: bold;
      color: #000000;
    }

    &.marBot {
      margin-bottom: 0.625rem;
    }
  }

  .task-desc-main {
    margin-top: 20px;
  }

  .task-desc-item {
    margin-top: 20px;

    .task-desc-i-t {
      span {
        font-size: 24px;
        font-weight: bold;
        color: #000000;
      }
    }

    .task-desc-i-m {
      width: 100%;
      margin-top: 20px;

      img {
        width: 100%;
      }

      .linkMain {
        display: flex;
        align-items: center;

        .linkItem {
          flex-shrink: 0;
          margin: 10px 20px;
        }
      }
    }
  }

  .require-main {
    width: 100%;
    display: flex;
    justify-content: center;
    text-align: center;

    &.column {
      flex-direction: column;
      align-items: center;
    }

    &.row {
      flex-direction: row;
      flex-wrap: wrap;
    }

    .require-m-i {
      // width: 3.75rem;
      margin: 0 0.3125rem 0.3125rem 0;
      display: flex;
      justify-content: center;
      text-align: center;

      .require-m-it {
        width: 100%;
        height: 2.5rem;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;

        video {
          width: 100%;
          height: 100%;
        }

        img {
          width: 100%;
        }

        i {
          font-size: 1.875rem;
          color: #fff;
          position: absolute;
          left: calc(50% - 0.9375rem);
          top: calc(50% - 0.9375rem);
          z-index: 33;
        }
      }

      .require-m-ib {
        height: 1.25rem;
        text-align: center;
        margin-top: 0.3125rem;
      }

      .normal {
        color: #3FCE57;
      }

      .error {
        color: #FF5858;
      }
    }
  }

  .feedback-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;

    .feedback-item {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;

      .feedback-img {
        max-width: 80px;
        max-height: 80px;
        cursor: pointer;
        border-radius: 4px;
        transition: transform 0.2s;

        &:hover {
          transform: scale(1.1);
        }
      }

      .feedback-link {
        color: #409EFF;
        text-decoration: none;
        font-size: 14px;

        &:hover {
          text-decoration: underline;
        }
      }
    }
  }
}
</style>
