<template>
  <div class="header-content">
    <div class="top_l">
      <img :src="require('@/assets/flow/left.png')" alt="" />
      <div class="top_lil">
        <span>{{ $t('m.m207') }}</span>
      </div>
    </div>
    <div class="top_m">
      <span>{{ viewProps.title ? viewProps.title : $t('m.m218') }}</span>
    </div>
    <div class="top_r">
      <template v-if="!viewProps ||
        !viewProps.customButtons ||
        viewProps.customButtons.length == 0
        ">
        <div class="top_rm">
          <div class="top_rmil">
            <span>{{ $t('m.m208') }}</span>
          </div>
          <img :src="require('@/assets/flow/left.png')" alt="" />
        </div>
      </template>
    </div>
  </div>
</template>

<script>
export default {
  name: 'FlowHeaderView',
  props: ['viewProps'],
  data() {
    return {}
  },
  watch: {}
}
</script>

<style lang="scss" scoped>
.header-content {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;

  .top_l {
    flex-shrink: 0;
    width: 80px;
    height: 42px;
    margin: 0 10px;
    padding: 0 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba($color: #363636, $alpha: 0.5);
    border-radius: 5px;

    img {
      flex-shrink: 0;
      width: 10px;
      height: 18px;
      margin-right: 6px;
    }

    .top_lil {
      span {
        font-size: 18px;
        color: #ffffff;
      }
    }
  }

  .top_m {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    word-break: break-all;
    text-align: center;

    span {
      font-size: 20px;
      color: #fff;
    }
  }

  .top_r {
    flex-shrink: 0;
    width: 120px;
    height: 42px;
    display: flex;
    align-items: center;
    justify-content: center;

    .top_rm {
      flex-shrink: 0;
      height: 100%;
      padding: 0 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba($color: #363636, $alpha: 0.5);
      border-radius: 5px;

      img {
        flex-shrink: 0;
        width: 10px;
        height: 18px;
        margin-left: 6px;
        transform: rotate(180deg);
      }

      .top_rmil {
        span {
          font-size: 18px;
          color: #ffffff;
        }
      }
    }
  }
}
</style>
