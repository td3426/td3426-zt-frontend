<template>
    <div>
        <!-- <img src="../assets/images/home/bg4.jpg" style="width:100%;" />
        <img src="../assets/images/home/bg.gif" style="width:100%;" /> -->
        <!-- 轮播大图 -->
        <el-carousel :interval="5000" arrow="always" :height="bannerHeight + 'px'">
            <el-carousel-item v-for="(img,index) in imgs" :key="index">
                <img ref="bannerHeight" :src="img" width="100%" @load="imgLoad">
            </el-carousel-item>
        </el-carousel>
        <div class="footer">
            <div class="flex flex-pack-center" style="padding:55px 30px;">
                <div class="flex-1 flex footer-list " style="padding-right: 20px;">
                    <div>
                        <img src="../assets/images/home/1.png">
                        <div class="title">设计中心</div>
                        <div>创意多快好省<br>数万名设计师入驻<br>设计需求和市场无缝对接</div>
                    </div>
                    <div>
                        <img src="../assets/images/home/2.png">
                        <div class="title">备料中心</div>
                        <div>亚洲最大橡胶木备料占地三万八千平年产三万方</div>
                    </div>
                    <div>
                        <img src="../assets/images/home/3.png">
                        <div class="title">喷漆中心</div>
                        <div>占地32亩 日产1200套 共享喷涂 高端工艺</div>
                    </div>
                    <div>
                        <img src="../assets/images/home/4.png">
                        <div class="title">企业云MES</div>
                        <div>制造管理平台，制造全周期管控，数字化作业 高效率运作，节省成本 运输一站式服务</div>
                    </div>
                    <div>
                        <img src="../assets/images/home/5.png">
                        <div class="title">物流中心</div>
                        <div>全产业链物流信息 优化调度系统 物联网加持</div>
                    </div>
                    <div>
                        <img src="../assets/images/home/6.png">
                        <div class="title">政企服务中心</div>
                        <div>政策通知和牵引<br>政策一键申报<br>政策批复及时回馈</div>
                    </div>
                    <div>
                        <img src="../assets/images/home/7.png">
                        <div class="title">金融中心</div>
                        <div>在线支付 信用数据画像 无需抵押 无需担保 随借随还 小额可贷 票据流转 信用可拆分</div>
                    </div>
                </div>
                <div style="border-left: 1px solid #B3B3B3;padding: 15px;text-align:center;font-size: 16px;padding-left: 50px;">
                    <div style="margin-top:20px;">微信公众号</div>
                </div>
            </div>
            <div style="text-align:center;border-top: 1px solid #B3B3B3;max-width: 1200px;margin: 0 auto;padding: 30px;font-size:16px;">
                <div>版权所有</div>
                <div class="flex flex-pack-center" style="margin-top:20px;">
                    <div>Copyright@2020 All Rights Reserved</div>
                    <!-- <div style="width:100px;"></div>
                    <div></div> -->
                </div>
            </div>
        </div>
    </div>
</template>

<script>
    // import SliderIndex from '@/components/Slider-index.vue'
    import { Carousel } from 'element-ui';
    export default {
        components: {
            // SliderIndex 
        },
        data() {
            return {
                imgs: [
                    require('../assets/images/home/home_bg1.jpg'),
                    require('../assets/images/home/home_bg2.gif'),
                ],
                bannerHeight: '',
            }
        },
        mounted() {
            this.imgLoad()
            window.addEventListener('resize', () => {
                if (this.$refs.bannerHeight[0]) this.bannerHeight = this.$refs.bannerHeight[0].height
                this.imgLoad()
            }, false)
        },
        methods: {
            imgLoad() {
                this.$nextTick(() => {
                    if (this.$refs.bannerHeight[0]) this.bannerHeight = this.$refs.bannerHeight[0].height
                })
            },
        }
    }
</script>
<style scoped>
    .backgroud {
        background: #F5F5F5;
        height: 480px;
    }
    .footer{
        background: url(../assets/images/home/bg5.jpg) center;
        background-size: cover;
        color: #B3B3B3;
        font-size: 12px;
    }
    .footer-list{
        max-width: 1000px;
        overflow: hidden;

    }
    .footer-list >div{
        width: 14.1%;
        text-align: center;
        padding: 0 10px;
    }
    .footer-list .title{
        font-size: 16px;
        margin: 10px auto;
    }
    
</style>