<template>
  <div class="form-node-attachment">
    <div class="form-node-a-t">
      <div class="form-node-a-tl">
        <span> {{ $t('m.m392') }} </span>
      </div>
    </div>
    <div class="form-node-a-m wsl-hide-scroll" v-if="viewProps.attachmentUpload && viewProps.attachmentUpload.length > 0">
      <div class="form-node-a-mi" v-for="(item, index) in viewProps.attachmentUpload" :key="`attach_${index}`"
        @click="handleShowMulti(item)">
        <div class="form-node-a-mit">
          <video v-if="item.type == 'video'" :src="item.url" :controls="false"></video>
          <img v-if="item.type == 'image'" :src="item.url" alt="" />
          <img v-if="item.type == 'pdf'" :src="require('@/assets/image/icon/icon_pdf.png')" alt="" />
        </div>
        <el-tooltip class="item" effect="dark" :content="item.name" placement="top">
          <div class="form-node-a-mim">
            {{ item.name }}
          </div>
        </el-tooltip>
      </div>
    </div>
    <div class="form-node-a-m no-data" v-else>
      <div class="form-node-a-m-t">
        <img :src="require('@/assets/svg/ai/no_data.png')" alt="">
      </div>
      <div class="form-node-a-m-b">
        <span>{{ $t('m.m427') }}</span>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: 'nodeAttachment',
  props: ['attachmentProps'],
  data() {
    return {
      viewProps: this.attachmentProps,
      uploadLoadingVisible: false,
      multiVisible: true,
      cloudDocumentVisible: false
    }
  },
  watch: {
    '$store.getters.flow.flowFormData': {
      handler(val) {
        this.viewProps = val
      },
      deep: true
    }
  },
  components: {
  },
  methods: {
    handleShowMulti: function (item) {
      window.open(item.url, '_blank')
    }
  }
}
</script>
<style lang="scss" scoped>
.form-node-attachment {
  width: calc(100% - 32px);
  padding: 20px 16px;

  .form-node-a-t {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 8px;

    .form-node-a-tl {
      span {
        color: #333333;
        font-size: 16px;
      }
    }

    .form-node-a-tr {
      display: flex;
      align-items: center;

      .form-node-a-tri {
        padding: 0 5px;
        cursor: pointer;

        span {
          color: #2883FB;
          font-size: 14px;

        }
      }
    }

  }

  .form-node-a-m {
    width: calc(100% - 26px);
    min-height: 106px;
    max-height: 222px;
    overflow: hidden;
    overflow-y: scroll;
    padding: 13px;
    flex-wrap: wrap;
    display: flex;
    flex-direction: row;
    border-radius: 4px;
    border: 1px solid #AAB0BA;

    .form-node-a-mi {
      flex-shrink: 0;
      margin: 0 18px 15px 0;
      position: relative;
      cursor: pointer;

      .form-node-a-mit {
        width: 50px;
        height: 50px;
        border-radius: 8px;
        padding: 5px;
        border: 1px dashed #AAB0BA;
        display: flex;
        align-items: center;
        margin-bottom: 6px;

        img {
          width: 100%;
          height: 100%;
          object-fit: contain
        }

        video {
          @extend img;

          &::-webkit-media-controls-fullscreen-button {

            display: none;

          }

          &::-webkit-media-controls-play-button {
            display: none;
          }

          &::-webkit-media-controls-timeline {
            display: none;
          }

          &::-webkit-media-controls-current-time-display {
            display: none;
          }

          &::-webkit-media-controls-time-remaining-display {
            display: none;
          }

          &::-webkit-media-controls-mute-button {
            display: none;
          }

          &::-webkit-media-controls-toggle-closed-captions-button {
            display: none;
          }

          &::-webkit-media-controls-volume-slider {
            display: none;
          }
        }
      }

      .form-node-a-mim {
        width: 62px;
        font-size: 12px;
        color: #666;
        text-align: center;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .img-del {
        cursor: pointer;
        font-size: 14px;
        position: absolute;
        top: -5px;
        right: -5px;
        color: red;
      }
    }

    &.no-data {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;

      .form-node-a-m-t {
        flex-shrink: 0;
        width: 54px;
        height: 54px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 4px 4px 4px 4px;
        border: 1px dashed #AAB0BA;

        img {
          flex-shrink: 0;
          width: 34px;
          height: 34px;
        }
      }

      .form-node-a-m-b {
        width: 100%;
        margin-top: 6px;
        display: flex;
        align-items: center;
        justify-content: center;

        span {
          font-size: 12px;
          color: #666666;
        }
      }
    }
  }
}
</style>
