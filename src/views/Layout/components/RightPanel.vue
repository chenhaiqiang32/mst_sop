<template>
  <div class="right_panel wsl-scroll">
    <!-- <div class="home-top" v-show="!isWujie">
      <nav-bar></nav-bar>
    </div> -->
    <div style="display: flex; flex: 1; height: 100%;">
      <div class="page-left">
        <side-bar class="sidebar-container" />
      </div>
      <div class="page-right">
        <router-view :to="key" />
      </div>
    </div>
  </div>
</template>

<script>
import SideBar from './Sidebar.vue';
import NavBar from './Navbar.vue';
import { isWujie } from '@/utils/wujie';

export default {
  name: 'rightPanel',
  data() {
    return {
      isWujie: isWujie()
    };
  },
  components: {
    SideBar,
    NavBar
  },
  computed: {
    key() {
      return this.$route.path;
    }
  }
};
</script>

<style lang="scss" scoped="scoped">
.right_panel {
  width: 100%;
  display: flex;
  flex-direction: column;
  .home-top {
    width: 100%;
    height: 4.0625rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #fff;
  }

  .page-left {
    flex-shrink: 0;
    width: 5rem;
    background: rgb(255, 255, 255);
    box-shadow: rgb(0 0 0 / 5%) 0.5625rem 0px 1.75rem 0;
    height: 100%;
    margin-right: 0.125rem;
    overflow: hidden;
  }
  .page-right {
    width: calc(100% - 5rem);
    height: 100%;
    .right-panel-container {
      width: 100%;
      height: 100%;
    }
  }
}
</style>
