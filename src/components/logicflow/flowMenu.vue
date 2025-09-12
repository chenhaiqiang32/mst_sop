<template>
  <div class="flow-menu" ref="tool">
    <div v-for="menu in menuList" :key="menu.id">
      <span class="ef-node-pmenu" @click="menu.open = !menu.open">
        &nbsp;{{ menu.name }}
        <i
          :class="{
            'el-icon-arrow-down': menu.open,
            'el-icon-arrow-right': !menu.open,
          }"
        ></i>
      </span>
      <ul v-show="menu.open" class="ef-node-menu-ul">
        <div class="ef-node-menu-ulm">
          <li
            v-for="subMenu in menu.children"
            class="ef-node-menu-li"
            :key="subMenu.id"
            :type="subMenu.type"
            @mousedown="$_dragNode(subMenu)"
          >
            <img :src="subMenu.ico" alt="" draggable="false" />
            <div class="ef-node-menu-l-l">
              {{ subMenu.name }}
            </div>
          </li>
        </div>
      </ul>
    </div>
  </div>
</template>
<script>
export default {
  name: "nodeMenu",
  props: ["lf"],
  data() {
    return {
      menuList: null,
      dragging: false, // 标记是否正在拖拽
    };
  },
  components: {},
  created() {},
  mounted() {
    this.handleInitMenuData();
  },
  methods: {
    handleInitMenuData: async function () {
      this.menuList = await this.$store.dispatch("flow/getFlowMenuList", {
        type: "all",
      });
    },
    $_dragNode: async function (item) {
      if (this.dragging) {
        this.$message("操作频繁，请稍等");
        return;
      } // 如果正在执行，直接返回
      this.dragging = true;

      console.log("dragNode", item);
      // 根据企业套餐判断是否可以创建
      // const hasPermission = this.nodeMealPermission(item)
      // if (!hasPermission) {
      //   return false
      // }
      this.$props.lf.dnd.startDrag({
        type: item.type,
        properties: {
          templateKey: item.id,
          name: item.name,
          title: null,
          correct: 0,
        },
      });
      // 1秒后允许再次触发
      setTimeout(() => {
        this.dragging = false;
      }, 1000);
    },
    // 根据组件判断是否可以进行创建
    nodeMealPermission: function (nodeMenu) {
      if (
        this.$store.getters.user.companyMeal.OCR_TEMPLATE != 1 &&
        nodeMenu.id == "brand_recognition_template"
      ) {
        this.$message(this.$t("m.m323"));
        return false;
      }
      if (
        this.$store.getters.user.companyMeal.TEMPERATURE_TEMPLATE != 1 &&
        nodeMenu.id == "temperature_collect_template"
      ) {
        this.$message(this.$t("m.m323"));
        return false;
      }
      if (
        this.$store.getters.user.companyMeal.GPS_TEMPLATE != 1 &&
        nodeMenu.id == "location_report_template"
      ) {
        this.$message(this.$t("m.m323"));
        return false;
      }
      return true;
    },
  },
};
</script>
<style lang="scss" scoped>
.flow-menu {
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;

  .ef-node-pmenu {
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;
  }

  .ef-node-menu-li {
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;
  }

  .ef-node-menu-l-l {
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;
  }
}
</style>
