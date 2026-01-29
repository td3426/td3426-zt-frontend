<template>
  <div class="hr-head flex">
    <a-menu
      mode="horizontal"
      theme="dark"
      class="nav-user-menu"
      @openChange="toggleHeaderUserNavCollapsed"
    >
      <template v-if="logedUser && logedUser.user">
        <a-sub-menu key="sub1">
          <span class="menu_head" slot="title">
            <div class="header-img">
              <img
                :src="logedUser.user.avatar ? imgUrl + logedUser.user.avatar : require('@/assets/images/user.png')"
              />
            </div>
            <span>{{ logedUser.user.name || "" }}</span>
            <span style="margin-left:5px;" v-if="headerUserNavCollapsed">&#9650;</span>
            <span style="margin-left:5px;" v-else>&#9660;</span>
          </span>
          <a-menu-item key="1-1" @click="gotoPersonSet()">个人设置</a-menu-item>
          <!-- <a-menu-item key="1-1" @click="openModal('个人设置')">个人设置</a-menu-item> -->
          <!-- <a-menu-item key="1-2" @click="openModal('修改手机')">修改手机</a-menu-item>
          <a-menu-item key="1-3" @click="openModal('修改密码')">修改密码</a-menu-item>-->
          <a-menu-divider />
          <a-menu-item key="1-4" @click="logout">退出登录</a-menu-item>
        </a-sub-menu>
      </template>
      <template v-else>
        <a-menu-item key="2" @click="goto('/login')">登录</a-menu-item>
        <a-menu-item key="3" @click="goto('/register')">注册</a-menu-item>
      </template>
    </a-menu>
  </div>
</template>
<script>
import { IMG_URL_PRE } from "@/config";
export default {
  data() {
    return {
      imgUrl: IMG_URL_PRE
    };
  },
  methods: {
    toggleHeaderUserNavCollapsed() {
      this.headerUserNavCollapsed = !this.headerUserNavCollapsed;
    },
    gotoPersonSet() {
      this.goto(`/personSet/${this.$store.state.loginUser.user.id}`);
    },
    goto(path) {
      this.menus = null;
      this.$router.push(path);
    }
  }
};
</script>