<template>
    <div>
        <div class="block">
            <div class="flex flex-pack-center">
                <div class="flex">
                    <div class="left"><i style="font-size:34px;color:#CC995A;" class="iconfont icon-dggfg"></i></div>
                    <div class="right">
                        <div class="right-top">恭喜您，支付成功！</div>
                        <div class="right-middle flex">
                            <div>支付金额：<span class="price">¥{{price | price00}}</span></div>
                            <div>件数：<span>{{count}}</span></div>
                            <div>运费：<span>¥{{freight | price00}}</span></div>
                            <div>订单号：<span>{{orderId}}</span></div>
                        </div>
                        <div>
                            <el-button @click="goCgdd()" size="small" type="warning">返回订单列表</el-button>
                        </div>
                    </div>
                    <div></div>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
    // import WxPay from '@/components/pay/WxPay.vue';
    // import OfflinePay from '@/components/pay/OfflinePay.vue';
    // import ElsePay from '@/components/pay/ElsePay.vue';
    export default {
        components: {
            // OfflinePay
        },
        data() {
            return {
                // activeName: 'first',
                payCode:{
                    order_code:this.$route.query.o,
                    order_id:this.$route.query.i,
                    count:this.$route.query.c,
                    freight:this.$route.query.f,
                    price:this.$route.query.amount,
                },
            }
        },
        filters:{
            price00(price) {
                var f_x = Math.round(price) / 100;
                var s_x = f_x.toString();
                var pos_decimal = s_x.indexOf('.');
                if (pos_decimal < 0) {
                    pos_decimal = s_x.length;
                    s_x += '.';
                }
                while (s_x.length <= pos_decimal + 2) {
                    s_x += '0';
                }
                return s_x;
            },
        },
        created() {

        },
        mounted() {},
        methods: {
            back(path) {
                this.$router.go(-1);
            },
            
        }
    }
</script>

<style scoped>
    .left>i {
        line-height: 40px;
        vertical-align: top;
        margin-right: 20px;
    }
    .right-top {
        font-size:18px;
        font-weight:bold;
        color:rgba(204,153,90,1);
        line-height:25px;
        vertical-align: top;
        margin-bottom: 15px;
    }
    .right-middle>div {
        font-size: 12px;
        color: #4D4D4D;
        line-height:20px;
        margin-right: 15px;
        margin-bottom: 26px;
    }
    .price {
        font-size:14px;
        font-weight:bold;
        color:rgba(41,41,41,1);
    }
</style>