<template>
  <div>
    <div class="page-header">销售合同模板</div>
    <div>
      <CertState v-if="comp" :comp="comp"></CertState>
    </div>
    <div class="block">
      <div class="tpls flex">
        <div class="tpls-item" v-for="(tpl,idx) of tpls" :key="idx">
          <div
            class="item-mb flex flex-align-center flex-pack-center"
            @click="toPreview(tpl.view_url)"
          >
            <i class="iconfont icon-PDF1"></i>
          </div>
          <div class="item-title">{{tpl.title||'未知'}}</div>
          <!-- <a class="item-button" :href="imgUrl+tpl.view_url" target="_blank">预览</a> -->
          <el-button @click="toPreview(tpl.view_url)" style="width:70px;" size="small" type="primary" round>预览</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { IMG_URL_PRE } from "@/config";
import {  addProduct } from "@/service/design";
import { listContractTpl } from '@/service/contract';
import { getCompInfoById } from "@/service/company"
import CertState from '../comp/CertState.vue'
export default {
  components: {
    CertState
  },
  data() {
    return {
      imgUrl: IMG_URL_PRE,
      comp: null,
      tpls: [
        // {
        //   title: "123213",
        //   url: "123213"
        // },
        // {
        //   title: "123213",
        //   url: "123213"
        // }
      ]
    };
  },
  watch: {},
  async created() {
    listContractTpl(2).then(res => {
      this.tpls =  res
    });
    getCompInfoById(this.$store.state.loginUser.comp.id).then(res => {
      this.comp = res
    });
  },
  methods: {
    gotolink(path) {
      this.$router.push(path);
    },
    toPreview(url) {
      window.open(this.imgUrl+url);
    }
  }
};
</script>
<style>
</style>
<style scoped src="./style.css"></style>
<style scoped lang="less">
.block {
  box-shadow: none;
}
.tpls {
  overflow: hidden;
  padding: 30px 15px 10px 15px;
}
.tpls-item {
  // text-align: center;
  margin: 0 15px;
  margin-bottom: 10px;
}
.tpls-item > div.item-mb {
  width: 120px;
  height: 120px;
  background: #fff;
  padding: 10px;
  font-size: 16px;
  position: relative;
  border: 1px solid #ccc;
  cursor: pointer;
  &:hover {
    background-color: #fff8f5;
    border-color: #f5d3cf;
  }
}
.tpls-item > div:first-child i {
  font-size: 60px;
  color: #F66F6A;
}
.tpls-item > div.item-title {
  font-size: 14px;
  line-height: 40px;
}
.tpls-item > a.item-button {
  display: inline-block;
  width: 60px;
  text-align: center;
  height: 32px;
  line-height: 32px;
  border-radius: 16px;
  background: rgba(80, 116, 238, 1);
  border-radius: 16px;
  color: #fff;
  margin-top: 20px;
}
</style>