<template>
    <div class="zt-page-content">
        <div class="zt-block" style="margin-top:0;">
            <div class="select_list flex">
                <div class="select_item" v-for="(item,idx) in txglList" @click="tab(item,idx)" :class="{'active':txglIndex===idx}" :key="idx">
                    <div>{{item.name}}</div>
                    <i v-if="txglIndex!==idx" @click.stop="del_txgl(item)" class="iconfont icon-Group"></i>
                </div>
                <div @click="add_txgl()" class="add_item">
                    <i style="font-size:12px;position:relative;top:-1px;" class="iconfont icon-tianjia"></i> 新增商品分类</div>
            </div>
        </div>
        <div class="zt-block">
            <div class="zt-block-head flex">
                <div class="flex-1">
                    <span v-if="txglList && txglList.length>0">{{txglList[txglIndex].name}}</span>
                    <el-button @click="edit_txgl()" style="margin:0 20px;" type="text">修改</el-button>
                    <span @click="del_txgl()" style="padding:4px 10px;font-size:14px;font-weight:400;color:#F66F6A;cursor:pointer;">删除</span>
                </div>
                <!-- <div>
                    <el-button @click="add_quota()" size="mini" type="primary">新增商品分类产品</el-button>
                </div> -->
            </div>
            <div style="padding:10px 30px;">
                <div style="font-size:16px;color:#808080;line-height:40px">商品分类图</div>
                <div v-if="txglList && txglList.length>0" class="flex">
                    <div style="width:140px;height:140px;margin:5px;" v-for="(item,idx) in txglList[txglIndex].photos" :key="idx">
                        <div v-if="item" class="bg_img"
                        :style="{backgroundImage: 'url(' + imgUrl+item+'!width_250px' + ')'}"></div>
                    </div>
                </div>
                <div class="list" style="height: calc(100% - 60px);overflow-y: auto">
                    <div style="font-size:16px;color:#808080;line-height:40px" class="flex">
                        <div class="flex-1">商品分类商品</div>
                        <div>
                            <el-button @click="gotoProduct()" size="mini" type="primary">新增商品分类商品</el-button>
                        </div>
                    </div>
                    <el-table :data="quotaList" border style="width: 100%;" stripe>
                        <el-table-column prop="name" label="商品名字">
                            <template slot-scope="scope">
                                <a @click="goto('sjbq/detail/'+scope.row.id)">{{scope.row.name}}</a>
                            </template>
                        </el-table-column>
                        <el-table-column prop="name" label="类目">
                            <template slot-scope="scope">
                                <div style="display:inline-block;" v-for="(item,idx) in scope.row.cat.path" :key="idx">
                                    <span v-if="idx!=0">-</span>
                                    <span>{{item.name}}</span>
                                </div>
                            </template>
                        </el-table-column>
                        <el-table-column prop="stat" label="是否已上架">
                            <template slot-scope="scope">
                                <div v-if="scope.row.stat==1 || scope.row.stat==5">已上架</div>
                                <div style="color:#2BBAAE;" v-if="scope.row.stat==2">未上架</div>
                                <div style="color:#F66F6A;" v-if="scope.row.stat==3">已删除</div>
                            </template>
                        </el-table-column>
                        <el-table-column prop="stat" label="是否已出售">
                            <template slot-scope="scope">
                                <div v-if="scope.row.stat==5">已出售</div>
                                <div style="color:#2BBAAE;" v-else>未出售</div>
                            </template>
                        </el-table-column>
                        <el-table-column prop="n_visited" label="浏览次数">
                        </el-table-column>
                        <el-table-column prop="address" label="操作" width="120">
                            <template slot-scope="scope">
                                <el-button type="text" style="color:#016FFF;" size="small" @click="move_quota(scope.row)">
                                    移动至其他商品分类
                                </el-button>
                                <el-button type="text" style="color:#F66F6A;" size="small" @click="del_quota(scope.row)">
                                    从列表中移除
                                </el-button>
                            </template>
                        </el-table-column>
                    </el-table>
                </div>
                <div style="padding:12px">
                    <el-pagination background layout="prev, pager, next" :current-page.sync="queryOpt.pageNumber" :page-size="queryOpt.pageCount" :total="total"></el-pagination>
                </div>
            </div>
        </div>

        <el-dialog width="745px" :title="popTitle" :visible.sync="popVisible" :destroy-on-close="true">
            <MoveTxgl v-if="popTitle=='移动至其他商品分类'" :form="ruleForm" @hide="hide"></MoveTxgl>
            <AddTxgl v-else :form="ruleForm" :popTitle="popTitle" @hide="hide"></AddTxgl>
        </el-dialog>
    </div>
</template>
<script>
    import { IMG_URL_PRE } from '@/config';
    import { getSets,delSet,listSetProduct,removeFromSet } from '@/service/item';
    import AddTxgl from './AddTxgl.vue';
    import MoveTxgl from './MoveTxgl.vue';
    export default {
        components: {
            AddTxgl,MoveTxgl
        },
        data() {
            return {
                imgUrl: IMG_URL_PRE,
                popVisible: false,
                popTitle: '',
                queryOpt:{
                    pageNumber:1,
                    pageCount:15,
                },
                total:0,
                txglList:[],
                txglIndex:0,
                quotaList:[],
                set_no:"",
                ruleForm:{},
                showImgs:false,
                price_type:0,
            }
        },
        created() {
            this.showImgs = true;
            this.txgl_list();
        },
        mounted() {},
        methods: {
            goto(path,id){
                // if (this.$store.state.loginUser.comp.cert_stat!=2) {
                //     this.$message.error("企业未认证");
                //     return;
                // }
                this.$router.push(path);
            },
            tab(item,index) {
                this.txglIndex = index;
                this.set_no = item.set_no;
                this.quota_list(this.set_no);
            },
            txgl_list() {
                console.log('listTxgl');
                getSets({price_type:this.price_type}).then(rst => {
                    if (rst && rst.length>0) {
                        this.txglList = rst;
                        if (rst && rst.length>0) {
                            this.set_no = rst[this.txglIndex].set_no;
                            this.quota_list(this.set_no);
                        }
                    }
                    console.log(this.txglList);
                }).catch(err => {
                    console.log(err);
                    this.$message.error(err.message);
                });
            },
            add_txgl() {
                // if (this.$store.state.loginUser.comp.cert_stat!=2) {
                //     this.$message.error("企业未认证");
                //     return;
                // }
                this.popTitle = "新增商品分类";
                this.popVisible = true;
                this.ruleForm = {
                    name:"",
                    price_type:0,
                    photos:[],
                }
            },
            edit_txgl() {
                if (this.$store.state.loginUser.comp.cert_stat!=2) {
                    this.$message.error("企业未认证");
                    return;
                }
                this.popTitle = "修改商品分类";
                this.popVisible = true;
                this.ruleForm = {
                    set_no:this.txglList[this.txglIndex].set_no,
                    name:this.txglList[this.txglIndex].name,
                    price_type:0,
                    photos:this.txglList[this.txglIndex].photos,
                }
                console.log(this.ruleForm);
            },
            del_txgl(item) {
                if (this.$store.state.loginUser.comp.cert_stat!=2) {
                    this.$message.error("企业未认证");
                    return;
                }
                let set_no = null;
                console.log(item);
                if (item) {
                    set_no = item.set_no;
                } else {
                    set_no = this.set_no;
                }
                this.$confirm(`确认要删除吗?`, '温馨提示', {
                    confirmButtonText: '确定',cancelButtonText: '取消',type: 'warning'
                }).then(() => {
                    delSet({set_no:set_no}).then(rst => {
                        this.txgl_list();
                        this.$message.success('删除成功!');
                    }).catch(err => {
                        this.$message.error(err.message);
                    });
                });
            },
            hide() {
                this.popVisible=false;
                this.txgl_list();
            },
            quota_list(id) {
                console.log('listSetProduct');
                if (id) {
                    listSetProduct({set_no:id}).then(rst => {
                        this.quotaList = rst;
                        if (this.quotaList && this.quotaList.length>0) {
                            this.quotaList.forEach((e)=>{
                                if (e.cat && e.cat.path) {
                                e.cat.path = JSON.parse(e.cat.path);
                            }
                            })
                        }
                        console.log(rst);
                    }).catch(err => {
                        console.log(err);
                        this.$message.error(err.message);
                    });
                } else {
                    this.quotaList=[];
                }
            },
            gotoProduct() {
                if (this.$store.state.loginUser.comp.cert_stat!=2) {
                    this.$message.error("企业未认证");
                    return;
                }
                this.$router.push({
                    path:"/desgin/sjbq/submit",
                    query:{set_no:this.set_no,}
                })
            },
            // edit_quota(item,index) {
            //     this.item = {
            //         id:item.id,
            //         txgl_name:this.txglList[this.txglIndex].name,
            //         name:item.name,
            //         type:item.type,
            //         options:item.options,
            //     }
            //     this.popTitle = "修改工艺能力指标";
            //     this.popVisible = true;
            // },
            move_quota(item) {
                if (this.$store.state.loginUser.comp.cert_stat!=2) {
                    this.$message.error("企业未认证");
                    return;
                }
                this.ruleForm = {
                    id:item.id,
                    type:this.price_type,
                }
                this.popTitle = "移动至其他商品分类";
                this.popVisible = true;
            },
            del_quota(item) {
                if (this.$store.state.loginUser.comp.cert_stat!=2) {
                    this.$message.error("企业未认证");
                    return;
                }
                this.$confirm(`确认要移除吗?`, '温馨提示', {
                    confirmButtonText: '确定',cancelButtonText: '取消',type: 'warning'
                }).then(() => {
                    removeFromSet({set_no:this.set_no,product_no:item.id}).then(rst => {
                        this.quota_list(this.set_no);
                        this.$message.success('移除成功!');
                    }).catch(err => {
                        this.$message.error(err.message);
                    });
                });
            },
            
        }
    }
</script>
<style scoped src="../style.css"></style>
<style scoped>
    .icon {
        font-size: 13px;
    }
    .select_list {
        padding:15px 12px;
    }
    .select_list>div {
        padding:0 15px;
        height: 34px;
        line-height: 34px;
        cursor: pointer;
        border: 1px solid rgb(64, 158, 255);
        color: rgb(64, 158, 255);
        border-radius: 4px;
        margin: 8px 8px;
    }
    .select_list>div.active {
        background: rgb(64, 158, 255);
        color: #fff;
    }
    .select_list>div.add_item {
        border: 1px dashed #999;
        color: #777;
    }
    .select_item {
        position: relative;
    }
    .select_item i {
        position: absolute;
        top: -10px;
        right: -9px;
        font-size: 14px;
        color: #fff;
        display: inline-block;
        vertical-align: top;
        width: 16px;
        height: 16px;
        text-align: center;
        line-height: 16px;
        border-radius: 50%;
        background: rgba(0, 0, 0, 0.4);
    }
    .list>>> .el-table .cell {
        text-align: center;
    }
</style>