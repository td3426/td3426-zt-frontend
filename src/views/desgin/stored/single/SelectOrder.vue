<template>
  <div class="box flex">
        <div>
            <div class="list flex">
                <div class="item" v-for="(item,idx) in list" :key="idx">
                    {{item.name}}
                </div>
            </div>
            <el-button type="primary" size="mini">选择</el-button>
        </div>
        <div>
            <div>描述</div>
            <el-input v-model="ruleForm.order_intro" placeholder="请输入"></el-input>
        </div>
        <el-dialog width="550px" :title="popTitle" :visible.sync="popVisible" :destroy-on-close="true">
            <div>
                
            </div>
        </el-dialog>
    </div>
</template>

<script>
import { gaikuangSellerList } from '@/service/want';
export default {
    model: {
        prop: 'order_id',
        event: 'change',
    },
    props: ['order_id','list'],
    data() {
        return {
            popTitle: "",
            popVisible: false,
            newId: null,
            list: [],
        }
    },
    watch: {
        order_id:{
            handler() {
                this.newId = this.order_id;
            },
            deep: true
        }
    },
    methods: {
        onChange() {
            this.$emit("change", this.newId);
            console.log(this.newId);
        },
        refreshItems() { // 获取数据
            console.log('refreshItems');
            this.items = [];
            singleList(this.opt).then(rst => {
                this.total=rst.total;
                this.list = rst.list;
                this.list.forEach((e)=>{
                    this.$set(e,'checked',false);
                    this.allChecked=false;
                })
                console.log(this.list);
            }).catch(err => {
                console.log(err);
                this.$message.error(err.message);
            });
        },
    }
};
</script>

<style scoped lang="less">
    .box {
        position: relative;
        .list {
            width: calc(100% - 100px);
            height: 30px;
            overflow: hidden;
            &.active {
                width: 95%;
                height: unset;
            }
        }
        .item {
            padding: 0 14px;
            height: 30px;
            line-height: 30px;
            border-radius: 16px;
            font-size: 14px;
            color: #4D4D4D;
            cursor: pointer;
            margin: 0 6px 6px;
            transition: all 0.3s;
            &.active {
                background: #5074EE;
                color: #fff;
            }
        }
        
    }
</style>