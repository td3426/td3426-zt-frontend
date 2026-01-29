<template>
    <div>
        <!-- <div v-if="allColor" class="allColor flex">
            <div @click="selectShow()" class="allColor-left">
                <div class="allColor-item flex">
                    <div style="width:25px;height:25px;" :style="'background:'+colorText.color"></div>
                    <div>{{colorText.text}}</div>
                </div>
            </div>
            <transition name="fade">
                <div v-show="flagColor" class="fade">
                    <div @click.stop="selectHide()" class="masking"></div>
                    <div class="allColor-right">
                        <div class="allColor-item flex" @click="select(item)" v-for="(item,idx) of allColor" :key="idx">
                            <div :style="{background:item.color}"></div>
                            <div>{{item.text}}</div>
                        </div>
                    </div>
                </div>
            </transition>
            
        </div> -->
        <el-color-picker v-model="color" show-alpha :change="onChange()"
            :predefine="predefineColors"></el-color-picker>
    </div>
</template>

<script>
    export default {
        model: {
            prop: 'colors',
            event: 'change',
        },
        props:['colors'],
        data() {
            return {
                // flagColor:false,
                // allColor:[
                //     { color:"#808080", text:"灰色", },
                //     { color:"#FF0200", text:"红色", },
                //     { color:"#FEFF00", text:"黄色", },
                //     { color:"#008002", text:"绿色", },
                //     { color:"#1500FE", text:"蓝色", },
                //     { color:"#800080", text:"紫色", },
                //     { color:"#FFFFFF", text:"白色", },
                // ],
                color:null,
                predefineColors: [
                '#ff4500', '#ff8c00', '#ffd700',
                '#90ee90', '#00ced1', '#1e90ff',
                '#c71585', 'rgba(255, 69, 0, 0.68)',
                'rgb(255, 120, 0)', 'hsv(51, 100, 98)',
                'hsva(120, 40, 94, 0.5)', 'hsl(181, 100%, 37%)',
                'hsla(209, 100%, 56%, 0.73)', '#c7158577'
                ],
            }
        },
        watch: {
            colors:{
                handler() {
                    this.color = this.colors;
                },
                deep: true
            }
        },
        computed: {
            
        },
        created: function () {
            this.color = this.colors;
        },
        mounted() {
            console.log(this.color);
        },
        methods: {
            onChange(){
                console.log(666,this.color)
                this.$emit('change', this.color);
            },
            select(color) {
                // this.defaultColor = item;
                // this.$emit('funcColor',color);
                // this.flagColor = false;
            },
        }
    }
</script>
<style scoped>
    /*   动画淡出淡入   */
    .fade.fade-enter-active, .fade.fade-leave-active{
        transition: all 2s linear;
    }
    /* .fade.fade-enter-active{
        transition: all 0.5s linear;
    } */
    .fade.fade-enter, .fade.fade-leave-active {
        opacity: 0;
        background: rgba(7, 17, 27, 0);
    }
</style>
<style scoped>
    .allColor {
        position: relative;
    }
    .allColor-right{
        overflow: auto;
        width: 150px;
        height: 180px;
        padding: 10px 0 ;
        background: #fff;
        box-shadow: 0px 0px 4px 0px rgba(204, 204, 204, 1);
        position: absolute;
        top: 0;
        left: 100px;
        z-index: 999;
    }
    .allColor-item{
        /* float: left; */
        padding:3px 10px;
        margin-right: 10px;
        margin-bottom: 10px;
        cursor: pointer;
    }
    .allColor-right .allColor-item:hover {
        background: #F5F5F5;
    }
    .allColor-item>div:first-child {
        width: 25px;
        height: 25px;
        margin-right: 10px;
    }
    .allColor-item>div:last-child {
        font-size: 14px;
        color: #4D4D4D;
        line-height: 25px;
    }
    .allColor-left .allColor-item {
        margin:0;
    }
    .masking {
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        position: fixed;
        top: 0;
        left: 0;
        z-index: 10;
    }
</style>