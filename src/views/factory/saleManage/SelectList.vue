<template>
    <div>
        <div style="margin-bottom:20px;" @click="back()">
            <el-button size="mini">返回</el-button>
        </div>
        <div>
            <el-table :data="selectList">
                <el-table-column prop="id" label="选择">
                    <template slot-scope="scope">
                        <span class="radio_button">
                            <input type="radio" @click="select(scope.row,scope.$index)" :checked="scope.$index == mesIndex" name="radio" :id="scope.$index" class="regular-radio pull-right"/>
                            <label :for="scope.$index"></label>
                        </span>
                    </template>
                </el-table-column>
                <el-table-column prop="id" label="ID">
                </el-table-column>
                <el-table-column prop="name" label="商品名称">
                </el-table-column>
            </el-table>
        </div>
    </div>
</template>

<script>
    import _ from 'lodash';
    import { IMG_URL_PRE } from '@/config';
    import { getRequirePeitao } from '@/service/want';
    export default {
        model: {
            prop: 'mesIdx',
            event: 'change',
        },
        props:['mesList','mesIdx'],
        data() {
            return {
                mesIndex:null,
                selectList:[],
            }
        },
        watch: {
        },
        computed: {
            
        },
        created() {
            this.refreshItems();
        },
        mounted() {},
        methods: {
            refreshItems() {
                console.log('refreshItems');
                getRequirePeitao().then(rst => {
                    if (rst.rows && rst.rows.length>0) {
                        this.selectList = rst.rows;
                    }
                    console.log(this.selectList);
                }).catch(err => {
                    console.log(err);
                    this.$message.error(err.message);
                });
            },
            select(item,index) {
                this.mesIndex = index;
                this.$emit('selectItem',item);
                this.$emit('hide');
                console.log(index);
            },
            back() {
                this.$emit('hide',);
            },
        }
    }
</script>
<style scoped src="../style.css"></style>
<style scoped>
    div>>> .el-table {
        border-top: 1px solid #EBEEF5;
        border-left: 1px solid #EBEEF5;
        border-right: 1px solid #EBEEF5;
    }
    div>>> .el-table .cell {
        text-align: center;
    }
    .radio_button {
        margin: 0 auto 0;
    }
</style>