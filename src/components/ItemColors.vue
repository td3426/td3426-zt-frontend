<template>
    <div v-if="colors" class="colors">
        <div class="colors-item" @click="select(idx)" v-for="(item,idx) of colors" :key="idx">
            <div class="color-bg" :class="{'cur':colorIndex == idx}" :style="{background:item.colors}"></div>
            <div class="color-text">{{item.text}}</div>
        </div>
    </div>
</template>

<script>
    export default {
        props: {
            colors: Array,
        },
        data() {
            return {
                colorIndex:0,
            }
        },
        watch: {
        },
        mounted() {
            
        },
        computed: {
            
        },
        created: function () {

        },
        methods: {
            select(index) {
                this.colorIndex = index;
                this.$emit("funColor",index)
            },
        }
    }
</script>
<style scoped>
    .colors{
        clear: both;
    }
    .colors .colors-item {
        float: left;
        position: relative;
        margin-right: 10px;
    }
    .colors .colors-item .color-bg{
        width: 30px;
        height: 30px;
        border: 1px solid #CCCCCC;
    }
    .colors .colors-item .color-bg.cur {
        border: 2px solid #000;
    }
    .colors .colors-item .color-text {
        display: inline-block;
        width: 56px;
        height: 24px;
        line-height: 23px;
        text-align: center;
        background: #F5F5F5;
        border: 1px solid #CCCCCC;
        border-radius: 2px;
        font-size: 12px;
        color: #808080;
        position: absolute;
        top: 40px;
        left: calc(50% - 28px);
        display: none;
    }
    .colors .colors-item:hover .color-text {
        display: block;
    }
    .colors .colors-item:hover .color-bg{
        border: 2px solid #000;
    }
</style>