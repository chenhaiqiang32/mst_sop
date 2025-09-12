<template>
  <div class="no-data">
    <!-- <img :src="require('@/assets/404_images/404.png')" alt="" /> -->
    <div class="no-data-main-l">
      <span>{{ $t('m.m219') }}</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'noDataView',
  data() {
    return {}
  }
}
</script>

<style lang="scss" scoped>
.no-data {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  img {
    flex-shrink: 0;
    width: 12.5rem;
    height: 6.25rem;
  }
  .no-data-main-l {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 1.25rem;
    span {
      font-size: 1rem;
      color: rgb(95, 95, 99);
    }
  }
}
</style>
