<template>
  <div class="operation-content">
    <div class="operation-left">
      <template>
        <div
          class="operation-l-i"
          :class="$store.getters.sop.typeActive == 0 ? 'active' : ''"
          @click="handleSelectType('0')"
        >
          <div class="operation-l-ii">
            <i class="iconfont sop-gongzuozu"></i>
          </div>
          <div class="operation-l-il">
            <span>
              <!-- 工作组 -->
              {{ $t('m.m64') }}
            </span>
          </div>
        </div>
      </template>
      <div class="line"></div>
      <template>
        <div
          class="operation-l-i"
          :class="$store.getters.sop.typeActive == 1 ? 'active' : ''"
          @click="handleSelectType('1')"
        >
          <div class="operation-l-ii">
            <i class="iconfont sop-wodezuoye"></i>
          </div>
          <div class="operation-l-il">
            <span>
              <!-- 我的作业 -->
              {{ $t('m.m65') }}
            </span>
          </div>
        </div>
      </template>
      <template>
        <div
          class="operation-l-i"
          :class="$store.getters.sop.typeActive == 2 ? 'active' : ''"
          @click="handleSelectType('2')"
        >
          <div class="operation-l-ii">
            <i class="iconfont sop-yunweizhongxinzhihangjilu"></i>
          </div>
          <div class="operation-l-il">
            <span>
              <!-- 执行记录 -->
              {{ $t('m.m66') }}
            </span>
          </div>
        </div>
      </template>
    </div>
    <div class="operation-right">
      <my-operation-view
        v-if="$store.getters.sop.typeActive == 1"
      ></my-operation-view>
      <record-view v-else-if="$store.getters.sop.typeActive == 2"></record-view>
      <group-view v-else></group-view>
    </div>
  </div>
</template>
<script>
import groupView from './components/group.vue'
import recordView from './components/record.vue'
import myOperationView from './components/me.vue'
export default {
  name: 'operationView',
  components: {
    groupView,
    recordView,
    myOperationView
  },
  data() {
    return {}
  },
  mounted() {},
  methods: {
    handleSelectType: function (type) {
      this.$store.commit('sop/SET_TYPEACTIVE', type)
      if (type == 0) {
        this.$store.commit('layout/SET_RIGHTPLANETITLE', this.$t('m.m64'))
      } else if (type == 1) {
        this.$store.commit('layout/SET_RIGHTPLANETITLE', this.$t('m.m65'))
      } else if (type == 2) {
        this.$store.commit('layout/SET_RIGHTPLANETITLE', this.$t('m.m66'))
      }
    }
  }
}
</script>
<style lang="scss" scoped>
.operation-content {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  .operation-left {
    flex-shrink: 0;
    width: 9.5rem;
    display: flex;
    flex-direction: column;
    height: calc(100% - 1.5625rem);
    overflow-y: auto;
    border-right: 0.0625rem solid rgb(232, 232, 232);
    min-height: 10.625rem;
    padding: 1.5625rem 0.75rem 0;
    .operation-l-t {
      margin-bottom: 1.125rem;
    }
    .operation-l-i {
      display: flex;
      -webkit-box-align: center;
      align-items: center;
      height: 2.25rem;
      border-radius: 1.125rem;
      transition: all 0.2s ease-in 0s;
      cursor: pointer;
      .operation-l-ii {
        flex-shrink: 0;
        display: flex;
        -webkit-box-pack: center;
        justify-content: center;
        -webkit-box-align: center;
        align-items: center;
        margin-left: 0.75rem;
        margin-right: 0.4375rem;
        width: 1.875rem;
        height: 1.875rem;
        i {
          color: rgb(82, 94, 113);
        }
      }
      .operation-l-il {
        span {
          font-size: 0.875rem;
          color: rgb(82, 94, 113);
        }
      }
      &.active {
        background-color: rgb(232, 238, 245);
        .operation-l-ii {
          i {
            color: rgb(41, 141, 248);
          }
        }
        .operation-l-il {
          span {
            color: rgb(41, 141, 248);
          }
        }
      }
    }
  }
  .operation-right {
    flex-shrink: 0;
    width: calc(100% - 11rem);
    height: 100%;
    background-color: rgb(247, 247, 249);
  }
}
</style>
