<template>
  <div class="audit-content">
    <div class="audit-main">
      <audit-list-vue></audit-list-vue>
    </div>
  </div>
</template>

<script>
import { NavBar, SideBar, RightPanel } from '@/views/Layout/components';
import auditListVue from './components/auditList.vue';
export default {
  name: 'AuditViews',
  components: {
    NavBar,
    auditListVue
  },
  data() {
    return {};
  },
  computed: {},
  created() {},
  mounted() {},
  methods: {},
  beforeDestroy() {}
};
</script>

<style lang="scss" scoped>
.audit-content {
  width: 100%;
  height: 100%;
  .audit-top {
    width: calc(100% - 1.75rem);
    height: 4.0625rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #fff;
    .audit-t-l {
      span {
        font-size: 1.25rem;
        color: #1f2329;
      }
    }
  }
  .audit-main {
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
