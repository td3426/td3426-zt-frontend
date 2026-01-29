<template>
    <div class="sign">
        <div class="pop-header">
            <div>阶梯报价<span class="font14-grey1">（版权购买完成后自动上架）</span></div>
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
            <el-button @click="gotoQy(itemId)" size="mini" type="warning">发起签约</el-button>
        </div>
    </div>
</template>

<script>
    // import { goBuyQy } from '@/service/contract';
    export default {
        props: {
            itemId:String,
        },
        data() {
            return {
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
                // goBuyQy(itemId,JSON.stringify(this.order_info)).then(rst=>{
                //     if(rst.url) window.open(rst.url);
                //     // this.popVisible = false;
                //     // this.$message.success("发起签约成功");
                //     this.$emit('signState','签约');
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