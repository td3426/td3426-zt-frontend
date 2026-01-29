<template>
    <div class="partner">
        <div style="margin-bottom:20px;" class="flex">
            <div class="font14-grey" style="line-height:20px;"><i style="font-size:12px;color:red;margin-right:5px;position:relative;top:-1px;" class="iconfont icon-xinghaoc"></i></div>
            <div style="font-size:12px;color:#808080;line-height:20px;">
                <p style="margin-bottom:0px;">合作规则</p>
                <p style="margin-bottom:0px;">1、分成比例：每售出一件商品，支付给设计公司对应比例报酬。</p>
                <p style="margin-bottom:0px;">2、结算时间：采购方确认收货后七天结算。</p>
                <p style="margin-bottom:0px;">3、阶梯报价：报价后三个月内不能更改。</p>
                <p style="margin-bottom:0px;">4、完善”生产管理“对应的产品BOM系统自动计算交货时间。</p>
                <p style="margin-bottom:0px;">5、提交打样信息获得优先推荐。</p>
            </div>
        </div>
        <div class="pop-header">
            <div>合作期限</div>
        </div>
        <!-- <div style="margin-bottom:10px;" v-if="type == 1" class="pop-middle">
            <div class="flex"><div>法人代理人手机号</div><div>16789045678</div></div>
            <div class="flex"><div>职务</div><div>法人</div></div>
        </div> -->
        <div class="pop-middle">
            <div style="margin-bottom:10px;" class="flex flex-align-center">
                <div style="margin-right:50px;">
                    <span style="margin-right:10px;">合作期限</span>
                    <el-select size="small" style="width:140px;" v-model="timeval" placeholder="请选择">
                        <el-option v-for="item in options" :key="item.id"
                        :label="item.value+'个月'" :value="item.id">
                        </el-option>
                    </el-select>
                </div>
                <div><span style="margin-right:10px;">分成比例</span>
                    <span v-if="item && item.price_design_percent" style="color:#D70000;">{{item.price_design_percent}}%</span>
                </div>
            </div>
            
        </div>
        <div class="pop-header">
            <div>阶梯报价</div>
        </div>
        <div class="pop-list">
            <div>
                <div class="pop-list-con flex flex-align-center">
                    <div class="flex">
                        <div>订货数量</div>
                        <div class="flex">
                            <div style="margin:0 10px;">{{order_info[0].range.start}}</div>~
                            <el-input-number size="mini" v-model="order_info[0].range.end" @change="handleChange" :min="order_info[0].range.start"></el-input-number>
                        </div>
                        <!-- <div>以内</div> -->
                    </div>
                    <div  class="flex">
                        <div>单价</div>
                        <div><el-input type="number" style="max-width:120px;" size="mini" v-model="order_info[0].price"></el-input></div>                       
                   </div>
                </div>
            </div>
            <div>
                <div class="pop-list-con flex flex-align-center">
                    <div class="flex">
                        <div>订货数量</div>
                        <div class="flex">
                            <div style="margin:0 10px;">{{order_info[0].range.end+1}}</div>~
                            <el-input-number size="mini" :disabled="order_info[0].range.end==0 ? true : false" v-model="order_info[1].range.end" @change="handleChange" :min="order_info[0].range.end"></el-input-number>
                        </div>
                        <!-- <div>以内</div> -->
                    </div>
                    <div  class="flex">
                        <div>单价</div>
                        <div><el-input type="number" style="max-width:120px;" :disabled="order_info[0].range.end==0 ? true : false" size="mini" v-model="order_info[1].price"></el-input></div>                       
                   </div>
                </div>
            </div>
            <div>
                <div class="pop-list-con flex flex-align-center">
                    <div class="flex">
                        <div>订货数量</div>
                        <div class="flex">
                            <div style="margin:0 10px;">{{order_info[1].range.end+1}}</div>~
                            <el-input-number size="mini" :disabled="order_info[1].range.end==0 ? true : false" v-model="order_info[2].range.end" @change="handleChange" :min="order_info[1].range.end"></el-input-number>
                        </div>
                        <!-- <div>以内</div> -->
                    </div>
                    <div class="flex">
                        <div>单价</div>
                        <div><el-input type="number" style="max-width:120px;" :disabled="order_info[1].range.end==0 ? true : false" size="mini" v-model="order_info[2].price"></el-input></div>                       
                    </div>
                </div>
            </div>
            <div>
                <div class="pop-list-con flex flex-align-center">
                    <div class="flex">
                        <div>订货数量</div>
                        <div class="flex">
                            <div style="margin:0 10px;">{{order_info[2].range.end+1}}</div>以上
                            <!-- <el-input-number size="mini" :disabled="order_info[2].range.end==0 ? true : false" v-model="order_info[3].range.end" @change="handleChange" :min="order_info[2].range.end"></el-input-number> -->
                        </div>
                        <!-- <div>以内</div> -->
                    </div>
                    <div class="flex">
                        <div>单价</div>
                        <div><el-input type="number" style="max-width:120px;" :disabled="order_info[2].range.end==0 ? true : false" size="mini" v-model="order_info[3].price"></el-input></div>                       
                    </div>
                </div>
            </div>
        </div>
        <div class="pop-bottom">
            <el-button @click="gotoQy(item.id)" size="mini" type="warning">合作上架</el-button>
        </div>
    </div>
</template>

<script>
    // import { goBuyPercentQy } from '@/service/contract';
    export default {
        props: {
            item:Object,
        },
        data() {
            return {
                options: [
                    { id:1, value: 3 },
                    { id:2, value: 6 },
                    { id:3, value: 12 },
                    { id:4, value: 18 },
                    { id:5, value: 24 },
                    { id:6, value: 36 },
                ],
                timeval: null,
                order_info:[
                    {id:1,range:{start:1,end:0},price:0,},
                    {id:2,range:{start:0,end:0},price:0,},
                    {id:3,range:{start:0,end:0},price:0,},
                    {id:4,range:{start:0,end:null},price:0,},
                ],
            }
        },
        watch: {},
        computed: {},
        created () {
            
        },
        methods: {
            handleChange() {
                // console.log("handleChange");
            },
            gotoQy(itemId){
                this.order_info[1].range.start = parseInt(this.order_info[0].range.end+1);
                this.order_info[2].range.start = parseInt(this.order_info[1].range.end+1);
                this.order_info[3].range.start = parseInt(this.order_info[2].range.end+1);
                var flag = true;
                if (!this.timeval) {
                    this.$message.error("请选择合作期限");
                    flag = false;
                    return;
                }
                for (let i in this.order_info) {
                    if (this.order_info[i].range.end==0) {
                        this.$message.error("请填写所有范围");
                        flag = false;
                        return;
                    }
                    if (i<3 && this.order_info[i].range.start>this.order_info[i].range.end) {
                        this.$message.error("请填写有效的范围");
                        flag = false;
                        return;
                    }
                    if (this.order_info[i].price==0 || this.order_info[i].price==null) {
                        this.$message.error("请填写所有价格");
                        flag = false;
                        return;
                    }
                }
                console.log(this.order_info);
                if (flag == true) {
                    this.qianyue(itemId);
                }
            },
            qianyue(itemId) {
                // console.log(this.timeval);
                // goBuyPercentQy(itemId,this.timeval,JSON.stringify(this.order_info)).then(rst=>{
                //     this.$message.success("发起合作成功");
                //     this.$emit('hide');
                //     this.$emit('data');
                // }).catch(err=>{
                //     this.$message.error(err.message);
                // });
            },
        }
    }
</script>
<style scoped>
    
    .pop-header {
        padding: 0 20px;
        height: 60px;
        line-height: 60px;
        background: #fff;
        border-bottom: 1px solid #E6E6E6;
        font-size: 16px;
        color: #292929;
        font-weight: bold;
    }
    .pop-list {
        padding: 0 20px 20px 20px;
        background: #fff;
        margin-bottom: 20px;
    }
    .pop-list>div {
        padding: 20px 0;
        border-bottom: 1px solid #E6E6E6;
    }
    .pop-list>div>div.pop-list-title {
        font-size: 16px;
        font-weight:bold;
        color: #292929;
        padding: 20px 0;
    }
    .pop-list-con>div {
        line-height: 30px;
    }
    .pop-list-con>div>>> .el-input-number--mini{
        width: 110px;
        overflow: hidden;
        margin:0 10px;
    }
    .pop-list-con>div>>> .el-input--mini .el-input__inner {
        width: 110px;
    }
    .pop-list-con>div:first-child {
        width: 350px;
    }
    .pop-list-con>div:nth-child(2)>div:first-child {
        width: 50px;
    }
    .pop-middle {
        padding: 10px 20px 0 20px;
        background: #fff;
    }
    .pop-middle>div {
        font-size: 14px;
        color: #4D4D4D;
        line-height: 30px;
    }
    .pop-middle>div:last-child {
        padding-bottom: 10px;
        /* border-bottom: 1px solid #E6E6E6; */
    }
    .pop-middle>div>div:first-child {
        color: #808080;
        margin-right: 20px;
    }
    .pop-bottom {
        padding-top: 10px;
        /* background: #fff; */
    }
</style>