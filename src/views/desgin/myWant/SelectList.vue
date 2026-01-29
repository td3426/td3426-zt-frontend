<template>
    <div>
        <div style="margin-bottom:20px;" @click="back()" class="flex flex-justify-between">
            <el-button type="primary" plain size="mini">返回</el-button>
            <el-button @click="creatGoods()" type="primary" size="mini">新增作品</el-button>
        </div>
        <div class="frm">
            <el-table :data="selectList">
                <el-table-column prop="id" width="60px" label="选择">
                    <template slot-scope="scope">
                        <span class="radio_button">
                            <input type="radio" @click="select(scope.row,scope.$index)" :checked="scope.$index == mesIndex" name="radio" :id="scope.$index" class="regular-radio pull-right"/>
                            <label :for="scope.$index"></label>
                        </span>
                    </template>
                </el-table-column>
                <el-table-column prop="id" label="商品图">
                    <template slot-scope="scope">
                        <div style="width: 120px;height: 120px;">
                            <div v-if="scope.row.photoRender" class="bg_img"
                                :style="{backgroundImage: 'url(' +imgUrl+scope.row.photoRender[0]+'!width_250px'+ ')'}"></div>
                        </div>
                    </template>
                </el-table-column>
                <el-table-column prop="name" label="商品名称">
                    <template slot-scope="scope">
                        <a @click="goto('/factory/zysp/detail/'+scope.row.id)">{{scope.row.name}}</a>
                    </template>
                </el-table-column>
            </el-table>
        </div>
    </div>
</template>

<script>
    import _ from 'lodash';
    import { IMG_URL_PRE } from '@/config';
    import { gaikuangProducts } from '@/service/want';
    export default {
        model: {
            prop: 'mesIdx',
            event: 'change',
        },
        props:['mesList','mesIdx'],
        data() {
            return {
                imgUrl:IMG_URL_PRE,
                mesIndex:null,
                queryOpt:{
                    where:{
                        ids:null,
                        key:null,
                        catIds:null,
                        priceType:[1],
                        isMaster:true,
                    },
                    // page:{
                    //     pageNumber:1,
                    //     pageCount:16,
                    // },
                    order: [
                        ["createdAt","desc"]
                    ],
                },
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
            goto(path) {
                this.$router.push(path);
            },
            refreshItems() {
                console.log('refreshItems');
                gaikuangProducts(this.queryOpt).then(rst => {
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
            creatGoods() {
                this.$router.push('/desgin/fchz/submit');
            },
        }
    }
</script>
<style scoped src="../style.css"></style>
<style scoped>
    .frm {
        max-height:400px;
        border-top:1px solid #EBEEF5;
        border-bottom:1px solid #EBEEF5;
        overflow-y:auto;
    }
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