<template>
  <a-layout-header class="header flex flex-align-center flex-nowarp">
        <div class="logo" @click="goto('/home')">
          <img src="../../assets/images/logo-new.png" />
          <span style="display: none;">中国</span>家居产业智联网
        </div>
        <div class="header-right">
          <div class="hr-title">
            <StateCert v-if="logedUser.comp && logedUser.comp.name" :comp="logedUser.comp"></StateCert>
          </div>
          <div class="hr-menu">
            <a-menu
              v-if="navs && navs.length > 0 && defaultSelectedNavKeys"
              theme="dark"
              mode="horizontal"
              :selectedKeys="defaultSelectedNavKeys"
              class="nav-func-menu"
            >
              <a-menu-item v-for="nav in navs" :key="nav.key" @click="clickNav(nav)">{{ nav.name }}</a-menu-item>
            </a-menu>
          </div>
          <user-menu></user-menu>
        </div>
      </a-layout-header>
</template>
<script>
import StateCert from "./StateCert.vue";
import { setLocalStorge } from '@/service/common';
export default {
  components: {
    StateCert
  },
  data() {
    return {
      defaultSelectedNavKeys: []
    };
  },
  watch: {
    logedUser: function(newVal) {
      if (!newVal) {
        this.$router.push("/home");
        this.menus = null;
      } else {
        
      }
    },
    $route: {
        handler: function (val, oldVal) {
        },
        // 深度观察监听
        deep: true
    }
  },
  computed: {
    logedUser() {
      return this.$store.state.loginUser;
    },
    navs() {
      
    },
    // routePath() {
    //   return this.$route.path;
    // }
  },
  created: async function() {
    
  },
  mounted: async function() {
      
  },
  methods: {
    toggleHeaderUserNavCollapsed() {
      this.headerUserNavCollapsed = !this.headerUserNavCollapsed;
    },
    goto(path) {
      this.menus = null;
      this.$router.push(path);
    },
    async clickNav(nav) {
      if (nav.key && nav.key.indexOf("/") == 0) {
        await setLocalStorge("curNavKey", nav.key);
        this.$router.push(nav.key);
      }
      this.menus = nav.menus;
    },
  }
};
</script>
<style>
.nav-func-menu,
.nav-user-menu {
  background: none;
}

.ant-menu-submenu-popup .iconfont + span {
  margin-left: 10px;
}

.nav-func-menu .ant-menu-item,
.nav-user-menu .ant-menu-item {
  height: 100%;
  line-height: 60px;
}

.nav-func-menu .ant-menu-item-selected {
  background: rgba(249, 249, 249, 0.1) !important;
  /* opacity:0.1; */
  /* color: rgba(213, 160, 93, 1); */
  color: #e6e6e6;
}

.nav-user-menu .ant-menu-item-selected {
  background-color: transparent !important;
}

.nav-user-menu .ant-menu-submenu {
  height: 100%;
  border-bottom: none !important;
}

.nav-user-menu .ant-menu-submenu-title {
  height: 100%;
  display: flex;
  align-items: center;
}

.nav-user-menu .ant-menu-submenu-content {
  margin-top: 0;
}
</style>
<style scoped>
.layout {
  height: 100%;
}
.header {
  height: 60px;
  padding: 0;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  min-width: 1100px;
  z-index: 100;
  background: #5074ee;
}
.header-right {
  width: calc(100% - 240px);
  height: 60px;
}
.header-right:after {
  clear: both;
}
.header-right > div {
  display: inline-block;
  vertical-align: top;
}
.hr-title {
  line-height: 60px;
  margin-right: 4%;
  margin-left: 3%;
}
.logo {
  width: 240px;
  height: 60px;
  line-height: 60px;
  text-align: center;
  cursor: pointer;
  font-size: 20px;
  font-weight: 400;
  color: rgba(249, 249, 249, 1);
  /* border-right:1px solid rgba(71,101,221,1); */
  background: url("../../assets/images/logo_bg.png") no-repeat center center;
}
.logo img {
  height: 40px;
  margin-right: 10px;
}
.hr-menu {
  height: 60px;
  line-height: 60px;
}
.hr-head {
  height: 60px;
  line-height: 60px;
  float: right;
  margin-right: 20px;
}
.hr-head .menu_head {
  display: inline-block;
}
.hr-head .ant-menu-horizontal {
  /* width: 200px; */
  height: 60px;
  line-height: 60px;
  padding-left: 8%;
}
.nav-btn {
  padding: 17px 15px;
  color: #fff;
  cursor: pointer;
}

.layout-page {
  padding-top: 60px;
}
.layout-page.nopadding {
  padding-top: 0;
}

.layout-content {
  margin: 0;
  min-height: 280px;
  overflow: hidden;
  overflow-y: auto;
  /* background: url('../../assets/images/reg_bg.jpg') no-repeat center center; */
}
.layout-page >>> .layout-sider.ant-layout-sider {
  background: #414b5b;
}
.layout-page >>> .ant-menu-dark,
.layout-page >>> .ant-layout-sider-trigger {
  background: #414b5b;
}
.layout-page >>> .ant-menu-dark .ant-menu-inline.ant-menu-sub {
  background: #414b5b;
}
/* div>>> ul.ant-menu-dark,div>>> .ant-menu-dark .ant-menu-sub {
        background: #414B5B;
    } */
.layout-sider {
  overflow: auto;
  /* height: 100vh; */
  /* position: fixed; */
  /* left: 0; */
  /* top: 0; */
  /* padding-top: 80px; */
}
.layout-sider >>> .iconfont + span {
  margin-left: 10px;
}
.layout-sider >>> .ant-menu-inline-collapsed .iconfont + span {
  display: none;
}
.layout-sider >>> .ant-menu.ant-menu-dark .ant-menu-item-selected {
  background-color: #5074ee;
}
.header-img {
  width: 42px;
  height: 42px;
  position: absolute;
  left: -40%;
  top: 8px;
}

.header-img img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  vertical-align: top;
}

.layout >>> .el-dialog {
  min-width: 400px;
}

.new-header {
  background: linear-gradient(360deg, rgba(0, 70, 162, 0.5) 0%, rgba(0, 72, 170, 0.5) 100%);
  overflow: hidden;
}
.new-header .btn {
  padding: 5px 15px;
  color: #fff;
  cursor: pointer;
  border-radius: 16px;
}
.new-header .btn:hover {
  color: #1dffdc;
}
.new-header .menu-bar .btn {
  margin: 0 15px;
  font-size: 16px;
}
.new-header .menu-bar .btn.active {
  color: #1dffdc;
}
.new-header .log-bar .btn {
  width: 84px;
  height: 32px;
  text-align: center;
}
.new-header .log-bar .btn.bordered {
  border: 1px solid #fff;
}
.nav-user-menu .menu_head i {
  display: inline-block;
  transform: rotate(90deg);
  -ms-transform: rotate(90deg); /* IE 9 */
  -webkit-transform: rotate(90deg); /* Safari and Chrome */
  margin-left: 5px;
  -webkit-transition: all 0.1s linear;
  transition: all 0.1s linear;
}
.nav-user-menu:hover .menu_head i {
  transform: rotate(270deg);
  -ms-transform: rotate(270deg); /* IE 9 */
  -webkit-transform: rotate(270deg); /* Safari and Chrome */
}

/*--------------滚动条样式----------------*/
.layout .layout-page .layout-sider::-webkit-scrollbar {
  width: 3px;
  height: 3px;
}
.layout .layout-page .layout-sider::-webkit-scrollbar-track-piece {
  background-color: rgba(0, 0, 0, 0.1);
  -webkit-border-radius: 6px;
}
.layout .layout-page .layout-sider::-webkit-scrollbar-thumb:vertical {
  height: 3px;
  background-color: rgba(255, 255, 255, 0.7);
  -webkit-border-radius: 6px;
}
.layout .layout-page .layout-sider::-webkit-scrollbar-thumb:horizontal {
  width: 3px;
  background-color: rgba(255, 255, 255, 0.7);
  -webkit-border-radius: 6px;
}

@media (max-width: 980px) {
  .hr-title {
    display: none;
  }
}
</style>
