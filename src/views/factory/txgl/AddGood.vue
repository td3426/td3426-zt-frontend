<template>
    <div>
        <div class="frm" ref="load">
            <el-table :data="selectList" :row-key="getRowKeys" ref="multipleTable"
                @selection-change="handleSelectChange" :reserve-selection="true">
                <!-- <el-table-column prop="id"
                    type="selection" :reserve-selection="true"
                    width="60">
                </el-table-column> -->
                <el-table-column prop="id" width="60" label="选择">
                    <template slot-scope="scope">
                        <!-- <span class="radio_button">
                            <input type="radio" @click="select(scope.row,scope.$index)" :checked="scope.$index == selfIndex" name="radio" :id="scope.$index" class="regular-radio pull-right"/>
                            <label :for="scope.$index"></label>
                        </span> -->
                        <el-radio v-model="singleId" :label="scope.row.id"><i></i></el-radio>
                    </template>
                </el-table-column>
                <el-table-column prop="id" label="商品信息">
                    <template slot-scope="scope">
                        <div class="goodsInfo flex">
                            <div style="width: 90px;height: 90px;margin-right:20px">
                                <div v-if="scope.row.photo_render" class="bg_img"
                                    :style="{backgroundImage: 'url(' +imgUrl+scope.row.photo_render[0]+'!width_250px'+ ')'}"></div>
                            </div>
                            <div class="right flex-1">
                                <div class="name ellipsis1">
                                    <b @click="goto('/factory/zysp/detail/'+scope.row.id)">{{scope.row.name}}</b>
                                </div>
                                <div style="margin-bottom:6px">
                                    型号：{{scope.row.module_no}}
                                </div>
                                <div class="tag">
                                    <span v-if="scope.row.set">{{scope.row.set.name}}</span>
                                    <span v-if="scope.row.set && scope.row.style">|</span>
                                    <span v-if="scope.row.style">{{scope.row.style.name}}</span>
                                    <span v-if="scope.row.style && scope.row.module_no">|</span>
                                    <span v-if="scope.row.module_no">{{scope.row.module_no}}</span>
                                </div>
                            </div>
                        </div>
                    </template>
                </el-table-column>
                <!-- <el-table-column prop="name" label="商品名称">
                    <template slot-scope="scope">
                        <a @click="goto('/factory/zysp/detail/'+scope.row.id)">{{scope.row.name}}</a>
                    </template>
                </el-table-column> -->
            </el-table>
        </div>
        <div class="page flex">
            <div class="flex-1">
                <el-pagination background layout="prev, pager, next" :current-page.sync="queryOpt.page" :page-size="queryOpt.pagesize" :total="total"></el-pagination>
            </div>
            <!-- <div v-if="allSelectedId" style="line-height:32px;padding:0 20px;font-size:15px;">已选中
                <span style="color:#409EFF;">{{allSelectedId.length}}</span>
            </div> -->
        </div>
        <div class="flex flex-justify-around" style="padding: 30px 140px 0;">
            <el-button @click="hide('cancel')" style="width:76px;" size="small" type="primary" plain>取消</el-button>
            <el-button @click="addGoods()" style="width:76px;" size="small" type="primary">确定</el-button>
        </div>
    </div>
</template>

<script>
    import { debounce } from 'lodash';
    import { IMG_URL_PRE } from '@/config';
    import { listFxProduct } from '@/service/sharer';
    import { moveFromSet } from '@/service/item';
    export default {
        props:['set_id'],
        data() {
            return {
                imgUrl:IMG_URL_PRE,
                selfIndex:null,
                queryOpt:{
                    price_type:[0,1,2],
                    page:1,
                    pagesize:10,
                },
                total:10,
                selectList:[],
                comp:null,
                allSelectedId:[],
                singleId:null,
            }
        },
        watch: {
            'queryOpt.page': {
                handler() {
                    this.debounceRefreshItems();
                },
                deep: true
            },
        },
        created() {
            this.comp = this.$store.state.loginUser.comp;
            this.debounceRefreshItems = debounce(this.refreshItems, 500);
            this.refreshItems();
        },
        mounted() {},
        methods: {
            goto(path) {
                this.$router.push(path);
            },
            refreshItems() {
                // const _loading = this.$loading({
                //     target:this.$refs.load,
                //     lock: true,
                //     text: "拼命加载中....",
                // });
                listFxProduct(this.queryOpt).then(rst=>{
                    this.total=rst.total;
                    this.selectList = rst.list;
                    console.log(this.selectList);
                    // _loading.close();
                }).catch(err => {
                    // _loading.close();
                    console.log(err);
                    this.$message.error(err.message);
                });
            },
            getRowKeys(row) { 
                return row.id;
            },
            //确定选中
            handleSelectChange(rows) {
                console.log(rows);
                //将选中赋值到回显和传参数组
                this.templateRadio = rows;
                this.allSelectedId = [];
                if (rows) {
                rows.forEach(row => {
                    // if (this.smsFlag && row.mobile || this.mailFlag && row.mail) {
                        
                    // }
                    this.allSelectedId.push(row.id);
                });
                }
                console.log(this.allSelectedId);
            },
            // 从分销商品库添加商品到商品分类
            addGoods() {
                moveFromSet({set_id:this.set_id, product_id:this.singleId}).then(rst => {
                    console.log('moveFromSet',rst);
                    this.hide();
                    this.$message.success("添加成功");
                }).catch(err => {
                    console.log(err);
                    this.$message.error(err.message);
                });
            },
            hide(type) {
                this.$emit('hide',type);
            },
        }
    }
</script>
<style scoped src="../style.css"></style>
<style scoped>
    .frm {
        height:480px;
        /* border-top:1px solid #EBEEF5; */
        /* border-bottom:1px solid #EBEEF5; */
        overflow:hidden;
    }
    div.frm>>> .el-table {
        border-top: 1px solid #EBEEF5;
        border-left: 1px solid #EBEEF5;
        border-right: 1px solid #EBEEF5;
    }
    .goodsInfo .right {
        text-align: left;
    }
    .goodsInfo .right .name {
        font-size: 18px;
        color: #202020;
        margin-bottom: 8px;
    }
    .goodsInfo .right .tag span {
        color: #808080;
        margin-right: 10px;
    }
    .page {
        padding:10px;
        border-left:1px solid #EBEEF5;
        border-right:1px solid #EBEEF5;
        border-bottom:1px solid #EBEEF5;
    }
</style>