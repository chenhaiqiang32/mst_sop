<template>
  <div class="task-content">
    <div class="task-main">
      <div class="task-left">
        <div class="task-l-i" :class="$store.getters.task.typeActive == 0 ? 'active' : ''"
          @click="handleSelectType('0')">
          <div class="task-l-ii">
            <i class="iconfont sop-task"></i>
          </div>
          <div class="task-l-il">
            <span>{{ $t('m.m98') }}</span>
          </div>
        </div>
        <div class="task-l-i" :class="$store.getters.task.typeActive == 3 ? 'active' : ''"
          @click="handleSelectType('3')">
          <div class="task-l-ii">
            <i class="iconfont sop-yunweizhongxinzhihangjilu"></i>
          </div>
          <div class="task-l-il">
            <span>{{ $t('m.m457') }}</span>
          </div>
        </div>
        <div class="task-l-i" :class="$store.getters.task.typeActive == 1 ? 'active' : ''"
          @click="handleSelectType('1')">
          <div class="task-l-ii">
            <i class="iconfont sop-woderenwu"></i>
          </div>
          <div class="task-l-il">
            <span>{{ $t('m.m99') }}</span>
          </div>
        </div>
        <div class="task-l-i" :class="$store.getters.task.typeActive == 2 ? 'active' : ''"
          @click="handleSelectType('2')">
          <div class="task-l-ii">
            <i class="iconfont sop-yunweizhongxinzhihangjilu"></i>
          </div>
          <div class="task-l-il">
            <span>{{ $t('m.m66') }}</span>
          </div>
        </div>
      </div>
      <div class="task-right">
        <my-task-view v-if="$store.getters.task.typeActive == 1"></my-task-view>
        <record-view v-else-if="$store.getters.task.typeActive == 2"></record-view>
        <plan-task-view v-else-if="$store.getters.task.typeActive == 3"></plan-task-view>
        <plan-view v-else></plan-view>
      </div>
    </div>
  </div>
</template>
<script>
import planView from './components/plan.vue'
import recordView from './components/record.vue'
import myTaskView from './components/me.vue'
import planTaskView from './components/plan-task.vue'
import { NavBar } from '@/views/Layout/components'
export default {
  name: 'TaskView',
  components: {
    planView,
    recordView,
    myTaskView,
    planTaskView,
    NavBar
  },
  data() {
    return {}
  },
  mounted() { },
  methods: {
    handleSelectType: function (type) {
      this.$store.commit('task/SET_TYPEACTIVE', type)
      if (type == 0) {
        this.$store.commit('layout/SET_RIGHTPLANETITLE', this.$t('m.m98'))
      } else if (type == 1) {
        this.$store.commit('layout/SET_RIGHTPLANETITLE', this.$t('m.m99'))
      } else if (type == 2) {
        this.$store.commit('layout/SET_RIGHTPLANETITLE', this.$t('m.m66'))
      }
    }
  }
}
</script>
<style lang="scss" scoped>
.task-content {
  width: 100%;
  height: 100%;

  .n-top {
    width: calc(100% - 2.5rem);
    height: 4.0625rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 0 0 2.5rem;

    .n-t-l {
      flex-shrink: 0;
      width: 16.875rem;

      span {
        font-size: 1.25rem;
        color: #1f2329;
      }
    }

    .n-t-m {
      width: calc(100% - 16.875rem);

      span {
        font-size: 1.125rem;
        color: #1f2329;
      }
    }
  }

  .task-main {
    display: flex;
    justify-content: space-between;
    width: calc(100% - 2.5rem);
    height: calc(100% - 4.0625rem);
    padding-left: 2.5rem;
    padding-top: 2rem;

    .task-left {
      flex-shrink: 0;
      width: 16.25rem;
      display: flex;
      flex-direction: column;
      height: calc(100% - 1.5625rem);
      overflow-y: auto;
      min-height: 10.625rem;

      .task-l-i {
        width: calc(100% - 2.125rem);
        padding: 0 0 0 1.5rem;
        margin-right: .625rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        min-height: 2.25rem !important;
        border-radius: 0.3125rem !important;
        margin-bottom: 0.125rem;
        cursor: pointer;

        .task-l-ii {
          margin-right: 0.625rem;

          i {
            color: rgb(82, 94, 113);
          }
        }

        .task-l-il {
          width: 100%;
          overflow: hidden;

          span {
            font-size: 0.875rem;
            color: rgb(82, 94, 113);
          }
        }

        &.active {
          background-color: rgb(232, 238, 245);

          .task-l-ii {
            i {
              color: rgb(41, 141, 248);
            }
          }

          .task-l-il {
            span {
              color: rgb(41, 141, 248);
            }
          }
        }
      }
    }

    .task-right {
      width: calc(100% - 16.25rem);
      height: 100%;
      background-color: rgb(247, 247, 249);
    }
  }
}
</style>
