<template>
    <!-- 组件-需求打样详情要用到的 -->
    <div v-if="item && item.id">
        <div class="zt-block" style="min-width:950px">
            <div style="padding:20px 30px;">
                <h3 style="font-weight:600;margin-bottom:0;" class="font14-grey ellipsis">{{item.title}}</h3>
            </div>
        </div>
        <div v-if="item && item[item.type]" class="zt-block" style="min-width:950px">
            <div class="zt-block-head">商品打样信息</div>
            <div v-for="(good,idx) in item[item.type].items" :key="idx">
                <div v-if="falgItem ? idx>=0 : idx==0" class="item">
                    <div>商品{{idx+1}}</div>
                    <div class="flex">
                        <div>类目</div>
                        <div v-if="good.cat" style="color:#B3B3B3">
                            {{good.cat.name}}
                        </div>
                    </div>
                    <div class="flex">
                        <div>风格</div>
                        <div v-if="good.style" style="color:#B3B3B3">
                            {{good.style.name}}
                        </div>
                    </div>
                    <div style="border-bottom:1px dashed #E6E6E6;padding-bottom:20px;" class="flex">
                        <div>数量</div>
                        <div v-if="good.count" style="color:#B3B3B3">
                            {{good.count}}个
                        </div>
                    </div>
                    <div class="flex">
                        <div>渲染图</div>
                        <div v-if="good.renderImgs.length>0" class="img_group">
                            <div v-for="(img,index) in good.renderImgs" :key="index" class="bg_img"
                            :style="{backgroundImage: 'url(' + imgUrl+img+'!width_250px' + ')'}"></div>
                        </div>
                    </div>
                    <div v-if="good.sizeImgs.length>0" class="flex">
                        <div>尺寸图</div>
                        <div class="img_group">
                            <div v-for="(img,index) in good.sizeImgs" :key="index" class="bg_img"
                            :style="{backgroundImage: 'url(' + imgUrl+img+'!width_250px' + ')'}"></div>
                        </div>
                    </div>
                    <div v-if="good.cadFiles.length>0" class="flex">
                        <div>CAD文件</div>
                        <div class="flex-1 flex">
                            <img style="width: 60px;" src="../../../../assets/images/desgin/icon_cad.png" alt="">
                            <div v-if="good.cadFiles" style="padding-top:50px" class="font14-grey1">{{good.cadFiles.length}}份</div>
                            <div style="padding-top:35px;margin-left: 20px;">
                                <a :href="imgUrl+good.cadFiles[0]" target="_bank">
                                    <el-button size="small" type="primary" plain>下载</el-button>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div v-if="item[item.type] && item[item.type].items.length>1 && idx==0" class="flex flex-pack-center">
                        <div class="btn-falgDesc cus-text" @click="showDesc('falgItem')" style="width:90px">显示更多
                            <i :class="{'active':falgItem}" class="falgDesc font14-grey1 iconfont icon-fanhuitubiao1"></i>
                        </div>
                    </div>
                </div>
            </div>
            <div class="list-item flex">
                <div class="list-item-tr">
                    <div class="font14-grey1">需求类型</div>
                    <div v-if="item.type && item.type=='peitao'">加工需求</div>
                    <div v-if="item.type && item.type=='gaikuang'">设计需求</div>
                    <div v-if="item.type && item.type=='dayang'">打样</div>
                </div>
                <div class="list-item-tr" style="width:240px">
                    <div>付款方式</div>
                    <div v-if="item[item.type] && item[item.type].payType">
                        <div>{{payTypeDesc}}</div>
                    </div>
                </div>
                <div class="list-item-tr">
                    <div>期望验收日期</div>
                    <div v-if="item[item.type]">{{item[item.type].checkDate | moment("YYYY/MM/DD")}}</div>
                </div>
                <div class="list-item-tr">
                    <div>验收方式</div>
                    <div v-if="item[item.type] && item[item.type].checkType==1">
                        样品寄送验收
                    </div>
                    <div v-if="item[item.type] && item[item.type].checkType==2">
                        视频验收
                    </div>
                </div>
                <div class="flex-1 flex flex-align-center">
                    <div>
                        <div v-if="item.offers && item.offers.length>0">
                            <div style="color:#2BBAAE;margin:0 0 10px 18px;">已应答</div>
                            <el-button v-if="item.state<4" @click="viewPipe()" size="mini" type="primary" round>查看应答</el-button>
                        </div>
                        <el-button v-if="item.offers && item.offers.length==0" 
                            @click="popPipe()" size="mini" type="primary" round>我要应答</el-button>
                        <div v-if="item.state==4" style="margin-top:10px;">
                            <el-button @click="goto('/want/sellerOrder')" size="mini" type="primary" round>查看订单</el-button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="list-desc">
                <div class="flex">
                    <div>收货人</div>
                    <div v-if="item[item.type]">{{item[item.type].reciver}}</div>
                </div>
                <div class="flex">
                    <div>寄送地址</div>
                    <div v-if="item[item.type]">{{item[item.type].address}}</div>
                </div>
                <div class="flex">
                    <div>联系方式</div>
                    <div v-if="item[item.type]">{{item[item.type].contact}}</div>
                </div>
            </div>
        </div>
        <div class="zt-block" style="min-width:950px">
            <div class="zt-block-head flex">
                <div class="flex-1">工艺及需求说明</div>
                <div class="btn-falgDesc cus-text" @click="showDesc('falgDesc')">显示详情
                    <i :class="{'active':falgDesc}" class="falgDesc font14-grey1 iconfont icon-fanhuitubiao1"></i>
                </div>
            </div>
            <div v-if="falgDesc" class="list-gynl flex">
                <div style="width: 50%;" class="flex">
                    <div>需求描述</div>
                    <div v-if="item[item.type] && item[item.type].desc" style="padding-right:50px;" class="font14-grey flex-1">{{item[item.type].desc}}</div>
                </div>
                <div v-if="item[item.type] && item[item.type].gybz && item[item.type].gybz.length>0" style="min-width:400px" class="flex">
                    <el-table :data="item[item.type].gybz" stripe border style="width: 100%">
                        <el-table-column prop="name" label="工艺要求" width="180">
                        </el-table-column>
                        <el-table-column prop="quota" label="参考值" width="180">
                            <template slot-scope="scope">
                                <div v-if="scope.row.quota && scope.row.quota.length>0" class="font14-grey1 flex">
                                    <div v-for="(quota,idx) in scope.row.quota" :key="idx">
                                        {{quota.name}}
                                    </div>
                                </div>
                            </template>
                        </el-table-column>
                    </el-table>
                </div>
            </div>
        </div>
        <el-dialog width="550px" :title="popTitle" :visible.sync="popVisible" :destroy-on-close="true">
            <ItemOffers :offers="offers" @hide="popVisible=false" @onSuccess="onSuccess"></ItemOffers>
        </el-dialog>
    </div>
</template>
<script>
    import _ from 'lodash';
    import { IMG_URL_PRE } from '@/config';
    import { peitaoOfferAdd } from '@/service/want';
    import { getPayType } from '@/service/pay';
    import ItemOffers from './ItemOffers.vue';
    export default {
        components:{
            ItemOffers,
        },
        props:["item"],
        data() {
            return {
                imgUrl:IMG_URL_PRE,
                popTitle:"",
                popVisible:false,
                rules: {
                    price: [
                        { required: true, message: '请填写出价', trigger: 'blur' }
                    ],
                },
                falgItem:false,
                falgDesc:false,
                ruleForm:{
                    requirementId:this.$route.params.id,
                    price:"",
                },
                offers:{},
                payTypes:[],
                payTypeDesc:null,
            }
        },
        async created() {
            this.payTypes = await getPayType();
            let obj =this.payTypes.find((e)=> {
                return e.code == this.item[this.item.type].payType;
            })
            if (obj) this.payTypeDesc = obj.desc;
            console.log(this.item);
        },
        mounted() {},
        methods: {
            goto(link) {
                this.$router.push(link);
            },
            back() {
                this.$router.go(-1);
            },
            showDesc(type) {
                if (type == 'falgDesc') {
                    this.falgDesc = !this.falgDesc;
                } else if (type == 'falgItem') {
                    this.falgItem = !this.falgItem;
                }
            },
            popPipe() {
                this.popTitle = "填写应答信息";
                this.popVisible = true;
                if (this.item.offers && this.item.offers.length>0) {
                    this.offers = this.item.offers[0][this.item.type];
                }
            },
            viewPipe() {
                this.popTitle = "查看应答信息";
                this.popVisible = true;
                if (this.item.offers && this.item.offers.length>0) {
                    this.offers = this.item.offers[0][this.item.type];
                }
                this.onSuccess();
            },
            onSuccess() {
                this.$emit("onSuccess");
            }
        }
    }
</script>
<style scoped src="../../style.css"></style>
<style scoped>
    .zt-block {
        box-shadow: none;
    }
    .zt-block-head {
        font-size: 18px;
        font-weight: 400;
        color: #3B3B3B;
        padding: 15px 30px 15px 30px;
        line-height: 25px;
    }
    .item {
        padding: 10px 30px;
        font-size: 14px;
        border-bottom:1px solid rgba(230,230,230,1);
    }
    .item>div {
        font-size: 16px;
        color: #808080;
        line-height: 22px;
        margin-bottom: 10px;
    }
    .item>div>div:first-child {
        width: 80px;
        color: #B3B3B3;
        text-align: left;
        margin-right: 10px;
    }
    .img_group>div {
        width:120px;
        height:120px;
        display: inline-block;
        vertical-align: top;
        margin: 5px;
        position: relative;
        left: -5px;
    }
    .list-item {
        padding: 10px 0;
        background:rgba(250,250,255,1);
    }
    .list-item>div {
        min-width: 160px;
        min-height: 110px;
        padding: 0 30px;
        border-right: 1px solid #E6E6E6;
        position: relative;
    }
    .list-item>div:last-child {
        border-right: 0;
    }
    .list-item .list-item-tr>div:nth-child(2) {
        font-size:18px;
        font-weight: 600;
        color:#3B3B3B;
        line-height:25px;
        margin-top: 10px;
        word-wrap: break-word;
    }
    .btn-falgDesc {
        width: 90px;
        font-size: 16px;
        font-weight: 400;
        color: #808080;
        cursor: pointer;
    }
    .falgDesc {
        display: inline-block;
        font-size: 20px;
        position: relative;
        top: 1px;
        transform: rotate(90deg);
    }
    .falgDesc.active {
        transform:rotate(270deg);
        -ms-transform:rotate(270deg); 	/* IE 9 */
        -moz-transform:rotate(270deg); 	/* Firefox */
        -webkit-transform:rotate(270deg); /* Safari 和 Chrome */
        -o-transform:rotate(270deg); 	/* Opera */
    }
    .list-desc {
        padding: 30px;
        color: #4D4D4D;
        border-top:1px solid rgba(230,230,230,1);
        border-bottom:1px solid rgba(230,230,230,1);
    }
    .list-desc>div {
        margin-bottom: 20px;
    }
    .list-desc>div:last-child {
        margin-bottom: 0px;
    }
    .list-desc>div>div:first-child {
        font-size:14px;
        color:#808080;
        line-height:22px;
        margin-right: 10px;
    }
    .list-gynl {
        padding: 20px 30px;
        color: #4D4D4D;
        border-bottom:1px solid rgba(230,230,230,1);
    }
    .list-gynl>div>div:first-child {
        font-size:14px;
        color:#808080;
        line-height:22px;
        margin-right: 10px;
    }
    .list-gynl>>> .has-gutter tr th {
        background: #E6E6E6;
    }
    .list-gynl>>> .el-table__header-wrapper {
        width: 100%;
    }
    
</style>