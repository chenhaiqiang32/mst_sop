<template>
  <div class="node" :class="showCurrentStatus(correct)">
    <div class="node_top">
      <div class="node_t_l NOT_SELECTED_NODE_TEXT">
        <img :src="showNodeIcon()" alt="">
      </div>
      <div class="node_t_r NOT_SELECTED_NODE_TEXT" :class="templateKey == 'end_template' ? 'end' : ''">
        <span class="NOT_SELECTED_NODE_TEXT">{{ name }}</span>
      </div>
    </div>
    <div class="n_desc NOT_SELECTED_NODE_TEXT">
      {{ showTitleContent() }}
    </div>
  </div>
</template>

<script>
export default {
  name: 'NodeView',
  props: {
    title: String,
    name: String,
    id: String,
    correct: Number,
    templateKey: String,
    isSelected: Boolean
  },
  mounted() {
  },
  methods: {
    showCurrentStatus: function (correct) {
      if (this.templateKey != 'start_template' && this.templateKey != 'end_template') {
        if (correct == 1) {
          return 'success'
        } else if (correct == 2) {
          return 'error'
        } else {
          return ''
        }
      } else {
        return ''
      }
    },
    showNodeIcon: function () {
      const type = this.templateKey
      if (type) {
        const isCorrect = !this.correct ? 'node_ic_s' : 'node_ic_d'
        const templates = this.templateKey.split('_template')
        return require(`@/assets/flow/node_ic/${isCorrect}/icon_${templates[0]}.png`)
      } else {
        return ''
      }
    },
    showTitleContent: function () {
      if (this.templateKey == 'start_template') {
        return this.$il8n.t('m.m413')
      } else if (this.templateKey == 'end_template') {
        return this.$il8n.t('m.m414')
      } else {
        return !this.title ? this.$il8n.t('m.m430') : this.title
      }
    },
    copyNode: function () {
      this.$emit('copy-event', this.id)
    },
    transformEvent: function () {
      this.$emit('transform-event', this.id)
    },
    deleteEvent: function () {
      this.$emit('delete-event', this.id)
    }
  }
}
</script>

<style scoped lang="scss">
.node {
  width: calc(100% - 2px);
  height: calc(100% - 2px);
  background: #FFFFFF;
  box-shadow: 0px 2px 8px 0px rgba(156, 156, 156, 0.25);
  border-radius: 4px 4px 4px 4px;
  border: 1px solid #E0E3E7;
  overflow: hidden;

  .node_top {
    width: calc(100% - 24px);
    height: 32px;
    padding: 0 12px;
    display: flex;
    align-items: center;
    border-bottom: 1px solid #e0e3e7;

    .node_t_l {
      flex-shrink: 0;
      width: 16px;
      height: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 2px;

      img {
        width: 100%;
        height: 100%;
      }
    }

    .node_t_r {
      display: flex;
      align-items: center;

      span {
        font-size: 14px;
        color: #2883FB;
      }

      &.end {
        span {
          color: #EE5D5D !important;
        }
      }
    }
  }

  .n_desc {
    height: 16px;
    padding: 12px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    color: #999999;
    font-size: 14px;
  }

  &.success {
    .node_top {
      background-color: #2883FB;

      .node_t_r {
        span {
          color: #FFFFFF;
        }
      }
    }

    .n_desc {
      font-weight: 500;
      font-size: 14px;
      color: #333333;
    }
  }

  &.error {
    .node_top {
      background-color: #E4514A;

      .node_t_r {
        span {
          color: #FFFFFF;
        }
      }
    }

    .n_desc {
      font-weight: 500;
      font-size: 14px;
      color: #333333;
    }
  }

}
</style>
