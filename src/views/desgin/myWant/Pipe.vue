<template>
  <div v-if="item && item.id" class="pipe" style="height:100%">
    <div class="zt-block" style="min-width:950px">
      <div class="item">
        <h3 class="font14-grey ellipsis">{{item.title}}</h3>
        <p
          v-if="item[item.type] && item[item.type].cat"
          style="color:#B3B3B3"
        >{{item[item.type].cat.name}}</p>
        <div class="img_group" v-if="item[item.type] && item[item.type].productImgs">
          <div
            v-for="(item,index) in item[item.type].productImgs"
            :key="index"
            class="bg_img"
            :style="{backgroundImage: 'url(' + imgUrl+item+'!width_250px' + ')'}"
          ></div>
        </div>
      </div>
      <div class="list-item flex">
        <div class="list-item-tr">
          <div class="font14-grey1">需求类型</div>
          <div v-if="item.type && item.type=='peitao'">加工需求</div>
          <div v-if="item.type && item.type=='gaikuang'">设计需求</div>
        </div>
        <div class="list-item-tr" style="min-width:300px;max-width:350px;">
          <div class="font14-grey1">出价预算</div>
          <div v-if="item[item.type] && item[item.type].prices && item[item.type].prices.length>0">
            <div>
              <span v-if="item[item.type].prices[0]">￥{{item[item.type].prices[0] | priceFilt}}</span>
              <span v-if="item[item.type].prices[1]">~{{item[item.type].prices[1] | priceFilt}}</span>
            </div>
          </div>
        </div>
        <div class="list-item-tr">
          <div class="font14-grey1">开始交货时间</div>
          <div
            v-if="item[item.type] && item[item.type].giveDate"
          >{{item[item.type].giveDate | moment("YYYY-MM-DD")}}</div>
        </div>
        <div class="list-item-tr">
          <div class="font14-grey1">需求量</div>
          <div v-if="item[item.type] && item[item.type].count">
            {{item[item.type].count}}
            <span class="font14-grey1">
              个
              <span v-if="item[item.type] && item[item.type].type==2">/月</span>
            </span>
          </div>
        </div>
        <div class="flex-1 flex flex-align-center">
          <div>
            <el-button
              v-if="item[item.type] && item[item.type].offers && item[item.type].offers.length==0"
              @click="popPipe()"
              size="mini"
              type="primary"
              round
            >我要应答</el-button>
            <div
              v-if="item[item.type] && item[item.type].offers && item[item.type].offers.length>0"
            >
              <div style="color:#2BBAAE;">已应答</div>
            </div>
          </div>
          <div class="btn-falgDesc">
            <i
              @click="showDesc()"
              :class="{'active':falgDesc}"
              class="falgDesc font14-grey1 iconfont icon-xiajiantou"
            ></i>
          </div>
        </div>
      </div>
      <div v-if="falgDesc" class="list-desc">
        <div class="flex">
          <div>需求说明</div>
          <div v-if="item[item.type]" class="font14-grey flex-1">{{item[item.type].desc}}</div>
        </div>
        <div class="flex">
          <div>参考链接</div>
          <div
            class="flex-1"
            v-if="item[item.type] && item[item.type].urls && item[item.type].urls.length>0"
          >
            <div
              v-for="(item,index) in item[item.type].urls"
              :key="index"
              class="font14-grey"
            >{{item}}</div>
          </div>
        </div>
      </div>
      <div
        v-if="item[item.type] && item[item.type].offers && item[item.type].offers.length>0"
        class="list-answer"
      >
        <div style="color:#3B3B3B;">应答回复</div>
        <div>
          <span>选择商品</span>
          <span
            @click="goto('/desgin/fchz/detail/'+answerItem.item.id)"
            style="color:#5074EE;cursor:pointer;"
          >{{answerItem.item.name}}</span>
        </div>
        <div>
          <span>交货时间</span>
          <span>{{answerItem.giveDate | moment("YYYY/MM/DD")}}</span>
        </div>
        <div>
          <span>出价</span>
          <span>¥{{answerItem.price | priceFilt}}</span>
        </div>
      </div>
    </div>
    <div class="block" style="min-width:950px;min-height:400px;">
      <div class="reply-header">我要回复</div>
      <!-- <div class="reply-header flex">
                <div class="flex-1">
                    <span style="margin-right:15px;">回复内容</span>
                    <span v-if="reply_list" class="font14-grey1">共{{reply_list.length}}条</span>
                </div>
                <el-button v-if="item[item.type] && item[item.type].offers && item[item.type].offers.length>0" @click="popReply()" size="small" type="primary" plain>我要回复</el-button>
      </div>-->
      <div class="reply-content">
        <div
          v-if="item[item.type] && item[item.type].offers && item[item.type].offers.length>0"
          class="reply-input flex"
        >
          <div>
            <i class="iconfont icon-touxiang"></i>
          </div>
          <div class="flex-1">
            <div>
              <el-input
                style="width:100%;height:100%"
                type="textarea"
                :rows="2"
                placeholder="请输入回复内容"
                v-model="replyText"
                maxlength="150"
                show-word-limit
              ></el-input>
            </div>
            <div style="text-align: right;padding-top:5px;">
              <el-button @click="replySubmit()" size="small" type="primary">回复</el-button>
            </div>
          </div>
        </div>
        <div
          v-if="item[item.type] && item[item.type].offers && item[item.type].offers.length>0"
          class="reply-header1 flex"
        >
          <div>历史回复</div>
          <span>共{{reply_list && reply_list.length || 0}}条</span>
        </div>
        <div v-if="reply_list && reply_list.length>0" class="reply">
          <div v-for="(item1,idx1) in reply_list" :key="idx1" class="reply-item">
            <div class="reply-name flex">
              <!-- <div class="bg_img"
              :style="{backgroundImage: 'url(' + imgUrl+item1.fromComp.logo+'!width_250px' + ')'}"></div>-->
              <div v-if="item1.fromCompId == comp_id">我的回复</div>
              <div v-else>{{item1.fromComp.name}}</div>
            </div>
            <div class="reply-padding">
              <div class="reply-text">{{item1.content}}</div>
              <div class="reply-time flex">
                <div class="flex-1">{{item1.createdAt | moment("YYYY年MM月DD日")}}</div>
                <!-- <el-button @click="popReply(item1,idx)" type="text">回复</el-button> -->
                <!-- <el-button v-if="item1.fromCompId == comp_id" @click="editReply(item1,idx)" size="small" type="text">修改</el-button> -->
                <el-button
                  v-if="item1.fromCompId == comp_id"
                  @click="del_reply(item1)"
                  style="color:#F66F6A;"
                  size="small"
                  type="text"
                >撤回</el-button>
              </div>
            </div>
            <!-- <div v-if="replyIndex === idx" class="reply-input">
                            <div>
                                <el-input style="width:100%;height:100%" type="textarea" :rows="3" placeholder="请输入回复内容"
                                v-model="replyText"></el-input>
                            </div>
                            <div style="text-align: right;padding-top:5px;">
                                <span style="line-height: 32px;margin-right: 10px;" class="font14-grey">{{replyText.length}}</span>
                                <el-button v-if="replyType == 2" @click="replySubmit()" size="small" type="primary">保存</el-button>
                                <el-button v-else @click="replySubmit()" size="small" type="primary">发送</el-button>
                            </div>
            </div>-->
          </div>
        </div>
        <div style="padding:30px;text-align:center;" v-if="reply_list && reply_list.length==0">
          <div
            v-if="item[item.type] && item[item.type].offers && item[item.type].offers.length>0"
          >暂无回复内容</div>
          <div v-if="item[item.type] && item[item.type].offers && item[item.type].offers.length==0">
            请先
            <el-button @click="popPipe()" type="text">我要应答</el-button>才能回复内容哦！
          </div>
        </div>
      </div>
    </div>
    <el-dialog width="550px" :title="popTitle" :visible.sync="popVisible" :destroy-on-close="true">
      <ItemPipe v-if="popTitle=='填写应答信息'" @onSuccess="refreshItems" @hide="popVisible=false"></ItemPipe>
      <ViewPipe v-if="popTitle=='查看应答信息'" @onSuccess="refreshItems" @hide="popVisible=false"></ViewPipe>
    </el-dialog>
  </div>
</template>
<script>
import _ from "lodash";
import { IMG_URL_PRE } from "@/config";
import {
  getRequireId,
  requireOfferList,
  replyRequireList,
  addReply,
  editReply,
  delReply
} from "@/service/want";
import ItemPipe from "./ItemPipe.vue";
import ViewPipe from "./ViewPipe.vue";
export default {
  components: {
    ItemPipe,
    ViewPipe
  },
  data() {
    return {
      imgUrl: IMG_URL_PRE,
      popTitle: "",
      popVisible: false,
      queryOpt: {
        where: {
          key: null,
          catIds: null
        },
        page: {
          pageNumber: 1,
          pageCount: 999
        }
      },
      total: 0,
      item: {},
      falgDesc: false,
      answerItem: null,
      reply_list: null,
      replyFlag: false,
      replyItem: "",
      replyText: "",
      replyIndex: null,
      replyType: null,
      comp_id: ""
    };
  },
  created() {
    this.comp_id = this.$store.state.loginUser.comp.id;
    this.refreshItems();
  },
  mounted() {},
  methods: {
    goto(link) {
      this.$router.push(link);
    },
    back() {
      this.$router.go(-1);
    },
    refreshItems() {
      console.log("refreshItems");
      let obj = {
        offers: { compIds: [this.comp_id] }
      };
      getRequireId(this.$route.params.id, obj)
        .then(rst => {
          this.item = rst;
          console.log(this.item);
          this.replyList();
        })
        .catch(err => {
          console.log(err);
        });
      let queryOpt = {
        where: {
          compIds: [this.comp_id]
        },
        page: {
          pageNumber: 1,
          pageCount: 10
        }
      };
      requireOfferList(this.$route.params.id, this.queryOpt)
        .then(rst => {
          if (rst.rows && rst.rows.length > 0) {
            this.answerItem = rst.rows[0];
          }
          console.log("requireOfferList", rst);
        })
        .catch(err => {
          console.log(err);
        });
    },
    showDesc() {
      this.falgDesc = !this.falgDesc;
    },
    replyList() {
      console.log("replyRequireList");
      replyRequireList(this.$route.params.id)
        .then(rst => {
          this.total = rst.count;
          this.reply_list = rst.rows;
          console.log(this.reply_list);
        })
        .catch(err => {
          console.log(err);
        });
    },
    popPipe() {
      this.popTitle = "填写应答信息";
      this.popVisible = true;
    },
    viewPipe() {
      this.popTitle = "查看应答信息";
      this.popVisible = true;
    },
    // popReply(item) {
    //     this.replyFlag = true;
    //     if (item) {
    //         this.replyText = item.content;
    //     }
    // },
    // editReply(item,index) {
    //     this.replyFlag = true;
    //     if (item) {
    //         this.replyItem = item;
    //         this.replyText = item.content;
    //     }
    //     this.replyType=2;
    // },
    // replySubmit() {
    //     let item = {
    //         requirementId:this.$route.params.id,
    //         content:this.replyText,
    //     }
    //     addReply(item).then(rst => {
    //         this.replyFlag = false;
    //         this.replyList();
    //         console.log(rst);
    //     }).catch(err => {
    //         console.log(err);
    //     });
    // },
    replySubmit() {
      let item = {
        requirementId: this.$route.params.id,
        content: this.replyText
      };
      if (this.replyType == 2) {
        editReply(this.replyItem.id, { content: this.replyText })
          .then(rst => {
            this.replyFlag = false;
            this.replyItem = "";
            this.$message.success("保存成功");
            this.replyList();
            console.log(rst);
          })
          .catch(err => {
            console.log(err);
          });
      } else {
        addReply(item)
          .then(rst => {
            this.replyFlag = false;
            this.replyText = "";
            this.$message.success("添加成功");
            this.replyList();
            console.log(rst);
          })
          .catch(err => {
            console.log(err);
          });
      }
    },
    del_reply(item) {
      this.$confirm("确认是否撤回?", "温馨提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        delReply(item.id)
          .then(rst => {
            this.replyFlag = false;
            this.$message.success("撤回成功");
            this.replyList();
          })
          .catch(err => {
            console.log(err);
          });
      });
    }
  }
};
</script>
<style scoped src="../style.css"></style>
<style scoped>
.zt-block {
  box-shadow: none;
}
.item {
  padding: 20px 30px;
  font-size: 14px;
  border: 1px solid rgba(230, 230, 230, 1);
}
.item h3 {
  font-size: 18px;
  font-weight: 600;
  color: #3b3b3b;
  line-height: 25px;
}
.img_group > div {
  width: 120px;
  height: 120px;
  display: inline-block;
  vertical-align: top;
  margin: 5px;
  position: relative;
  left: -5px;
}
.list-item {
  padding: 10px 0;
  background: rgba(250, 250, 255, 1);
}
.list-item > div {
  min-width: 160px;
  min-height: 110px;
  padding: 0 30px;
  border-right: 1px solid #e6e6e6;
  position: relative;
}
.list-item > div:last-child {
  border-right: 0;
}
.list-item .list-item-tr > div:nth-child(2) {
  font-size: 18px;
  font-weight: 600;
  color: #3b3b3b;
  line-height: 25px;
  margin-top: 10px;
  word-wrap: break-word;
}
.btn-falgDesc {
  position: absolute;
  right: 20px;
  bottom: 10px;
}
.falgDesc {
  display: inline-block;
  font-size: 12px;
  position: relative;
  top: 4px;
}
.falgDesc.active {
  transform: rotate(180deg);
  -ms-transform: rotate(180deg); /* IE 9 */
  -moz-transform: rotate(180deg); /* Firefox */
  -webkit-transform: rotate(180deg); /* Safari 和 Chrome */
  -o-transform: rotate(180deg); /* Opera */
}
.list-desc {
  padding: 30px;
  border-top: 1px solid rgba(230, 230, 230, 1);
  border-bottom: 1px solid rgba(230, 230, 230, 1);
}
.list-desc > div {
  margin-bottom: 20px;
}
.list-desc > div:last-child {
  margin-bottom: 0px;
}
.list-desc > div > div:first-child {
  font-size: 14px;
  color: #808080;
  line-height: 22px;
  margin-bottom: 12px;
  margin-right: 10px;
}
.list-answer {
  padding: 20px 30px;
  font-size: 14px;
  color: #ccc;
}
.list-answer > div {
  margin-bottom: 10px;
}
.list-answer > div:last-child {
  margin-bottom: 0;
}
.list-answer span:nth-child(1) {
  display: inline-block;
  vertical-align: top;
  width: 56px;
  text-align: right;
  margin-right: 20px;
}
/* -----回复------- */
.reply-header {
  padding: 0 30px;
  font-size: 14px;
  font-weight: bold;
  color: #292929;
  line-height: 52px;
  background: rgba(245, 245, 245, 1);
}
.reply-content {
  padding: 30px;
}
.reply-input {
  max-width: 500px;
  padding: 10px;
  /* border: 1px solid #ccc; */
  /* margin: 15px 0; */
}
.reply-input i {
  font-size: 48px;
  color: #d8d8d8;
  line-height: 54px;
  margin-right: 20px;
}
.reply-header1 {
  font-size: 14px;
  font-weight: bold;
  color: #292929;
  line-height: 40px;
  border-bottom: 1px solid #5074ee;
}
.reply-header1 > span {
  font-weight: 400;
  font-size: 12px;
  color: #808080;
  margin-left: 10px;
}
.reply {
  /* padding: 0 30px; */
}
.reply-item {
  padding: 20px 0 11px 0;
  border-bottom: 1px solid #dce1f1;
}
.reply-name {
  font-size: 14px;
  color: #5074ee;
  line-height: 20px;
  margin-bottom: 14px;
}
.reply-name .bg_img {
  width: 40px;
  height: 40px;
  border: 1px solid #ccc;
  margin-right: 10px;
}
.reply-padding {
  /* padding-left: 50px; */
}
.reply-padding .reply-text {
  font-size: 14px;
  color: #292929;
  line-height: 20px;
  margin-bottom: 10px;
}
.reply-padding .reply-time {
  font-size: 12px;
  color: #b3b3b3;
  line-height: 20px;
}
</style>