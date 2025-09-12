<template>
  <div class="home-content">
    <div class="home-main">
      <unpublished-vue></unpublished-vue>
    </div>
  </div>
</template>

<script>
import { NavBar, SideBar, RightPanel } from "@/views/Layout/components";
import unpublishedVue from "../Files/components/unpublished.vue";
export default {
  name: "HomeViews",
  components: {
    NavBar,
    unpublishedVue,
  },
  data() {
    return {};
  },
  computed: {},
  created() {},
  mounted() {},
  methods: {},
  beforeDestroy() {},
};
</script>

<style lang="scss" scoped>
.home-content {
  width: 100%;
  height: 100%;
  .home-top {
    width: calc(100% - 1.75rem);
    height: 4.0625rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #fff;
    .home-t-l {
      span {
        font-size: 1.25rem;
        color: #1f2329;
      }
    }
  }
  .home-main {
    width: 100%;
    height: 100%;
    overflow: hidden;
    overflow-y: scroll;
    padding: 0 2.625rem 0 1.75rem;
    box-sizing: border-box;
    -webkit-overflow-scrolling: touch;
  }
}
</style>
