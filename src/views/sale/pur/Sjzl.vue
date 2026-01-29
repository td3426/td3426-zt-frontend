<!-- 商品管理 -->
<template>
    <div class="container">
        <div class="header" style="min-width:1200px;"><div>上架总览-{{tabList[tabIndex].name}}</div></div>
        <div style="min-width:1200px;">
            <div class="tab_menu flex">
                <div v-for="(item,index) in tabList" :key="index" @click="tab(index)" class="flex menu_item" :class="{'cur':tabIndex == index}">
                    {{item.name}}
                </div>
            </div>
            <div class="flex" style="overflow: auto;margin: 20px;background: white;">
                <div style="background: rgba(255,255,255,1);padding: 20px;" class="flex-1 flex-justify-between flex-align-center">
                    <div style="font-size:18px;line-height: 40px;color:rgba(41,41,41,1);">全部上架（70）</div>
                </div>
                <div style="width: 300px;background: rgba(255,255,255,1);padding: 20px;" class="flex-justify-between flex-align-center">
                    <el-input placeholder="请输入内容"
                            prefix-icon="el-icon-search"
                            v-model="input2"></el-input>
                </div>
            </div>
            <div style="overflow: auto;margin: 20px;background: white;">
                <div class="Sjzl-table">
                    <div>
                        <el-table :data="tableData" style="width: 100%" ref="_table">
                            <el-table-column style="text-align: center" prop="date1" label="产品" width="380">
                                <template slot-scope="scope">
                                    <div class="flex">
                                        <div class="coverImg flex-justify-between">
                                            <!--<div class="background_a" style="background-image: url('../../../assets/images/bg1.jpg')">-->
                                            <!--</div>-->
                                            <img :src="scope.row.date1.img" alt="">
                                        </div>
                                        <div class="flex-1 flex-justify-between">
                                            <h3 class="text-name">{{scope.row.date1.name}}</h3>
                                            <p class="text-type">设计师：{{scope.row.date1.type}}</p>
                                            <p class="text-company">{{scope.row.date1.company}}</p>
                                        </div>
                                    </div>
                                </template>
                            </el-table-column>
                            <el-table-column prop="date2" label="历史盈利">
                            </el-table-column>
                            <el-table-column prop="date3" width="100" label="历史销量">
                            </el-table-column>
                            <el-table-column prop="date4" width="100" label="库存数量">
                            </el-table-column>
                            <el-table-column class="shop-style" prop="date5" label="渠道">
                                <template slot-scope="scope">
                                    <div class="shop-icon"><img :src="scope.row.date5.img1" alt=""></div>
                                    <div class="shop-icon"><img :src="scope.row.date5.img2" alt=""></div>
                                    <div class="shop-icon"><img :src="scope.row.date5.img3" alt=""></div>
                                </template>
                            </el-table-column>
                            <el-table-column class="shop-style" prop="date6" label="状态">
                                <template slot-scope="scope">
                                    <div class="shop-icon">{{scope.row.date6.text1}}</div>
                                    <div class="shop-icon">{{scope.row.date6.text2}}</div>
                                    <div class="shop-icon">{{scope.row.date6.text3}}</div>
                                </template>
                            </el-table-column>
                            <el-table-column class="shop-style" prop="date6" label="上架单价">
                                <template slot-scope="scope">
                                    <div class="shop-icon">{{scope.row.date6.text1}}</div>
                                    <div class="shop-icon">{{scope.row.date6.text2}}</div>
                                    <div class="shop-icon">{{scope.row.date6.text3}}</div>
                                </template>
                            </el-table-column>
                            <el-table-column class="shop-style" prop="date6" label="30天销量">
                                <template slot-scope="scope">
                                    <div class="shop-icon">{{scope.row.date6.text1}}</div>
                                    <div class="shop-icon">{{scope.row.date6.text2}}</div>
                                    <div class="shop-icon">{{scope.row.date6.text3}}</div>
                                </template>
                            </el-table-column>
                            <el-table-column label="操作">
                                <template slot-scope="scope">
                                    <el-button size="mini" @click="popEditRow(scope.row)">
                                        我要采购
                                    </el-button>
                                </template>
                            </el-table-column>
                        </el-table>
                    </div>
                    <div>
                        <el-pagination background layout="prev, pager, next" :total="total"></el-pagination>
                    </div>
                </div>
            </div>
        </div>
        <el-dialog :title="popTitle" :visible.sync="popVisible">
            <ItemShopCart :tableData="tableData[0].date1" :tableData1="tableData1"></ItemShopCart>
        </el-dialog>
    </div>
</template>

<script>
    import {  } from '@/service/company';
    import { addToPurCar, } from '@/service/sale';
    import ItemShopCart from '@/views/sale/pur/ItemShopCart.vue'
    export default {
        components: {
            ItemShopCart,
        },
        data() {
            return {
                activeIndex: '1',
                popVisible: false,
                popTitle: '',
                popType:null,
                rows: [],
                total:0,
                input2:"",// 搜索内容
                tabList:[
                    {name:"工厂自有款"},
                    {name:"设计师合作款"},
                ],
                tabIndex:"0",
                tableData: [],
                tableData1: [],
            }
        },
        created() {
            this.tableData = [{
                    date1: {
                        img:require('@/assets/images/bg2.jpg'),
                        name:"北欧实木床双人床主卧现代简约公主床有温馨感",
                        type:"张浩然",
                        company:"上海自然制造生态空间有限公司",
                        mi:"1.8米床单",
                    },
                    date2: '王小虎',
                    date3: '上海',
                    date4: 2,
                    date5: {
                        img1:require('@/assets/images/sale/mall/taobao.png'),
                        img2:require('@/assets/images/sale/mall/pinduoduo.png'),
                        img3:require('@/assets/images/sale/mall/tianmao.png'),
                    },
                    date6: {
                        text1:"1",
                        text2:"2",
                        text3:"2",
                    },
                },{
                    date1: {
                        img:"",
                        name:"北欧实木床双人床主卧现代简约公主床有温馨感",
                        type:"张浩然",
                        company:"上海自然制造生态空间有限公司",
                    },
                    date2: '王小虎',
                    date3: '上海',
                    date4: '普陀区',
                    date5: {
                        img1:require('@/assets/images/sale/mall/taobao.png'),
                        img2:require('@/assets/images/sale/mall/pinduoduo.png'),
                        img3:require('@/assets/images/sale/mall/tianmao.png'),
                    },
                    date6: {
                        text1:"1",
                        text2:"2",
                        text3:"2",
                    },
                }
            ];
            this.tableData1 = [{
                    title:"深圳市吉梦圆家具厂",
                    data:[{
                        date1: 0,
                        date2: '现货',
                        date3: '20',
                        date4: '200000.00',
                        date5: 1,
                        date6: 200000.00,
                    },{
                        date1: 0,
                        date2: '现货',
                        date3: '20',
                        date4: '200000.00',
                        date5: 1,
                        date6: 200000.00,
                    },]
                },{
                    title:"深圳市吉梦圆家具厂",
                    data:[{
                        date1: 0,
                        date2: '现货',
                        date3: '20',
                        date4: '200000.00',
                        date5: 0,
                        date6: 200000.00,
                    },]
                },];
        },
        computed: {
            selectedRowIds:function(){
                let ids = this.$refs._table.store.states.selection.reduce((pre,cur)=>{
                    pre.push(cur.id)
                    return pre;
                },[]);
                return ids;
            }
        },
        methods: {
            goto(path){
                this.$router.push(path);
            },
            // 选项卡
            tab(index) {
                this.tabIndex = index;
                console.log(index);
            },
            refreshRows() {
                // getMembersByDept(this.$store.state.loginUser.comp.id, this.dept_id).then(u=>{
                //     this.rows=u.list;
                //     this.total=u.total;
                // }).catch(err => {
                //     this.$message.error(err.message);
                // });
            },
            // 我要采购
            popEditRow(row){
                if (this.tabIndex == 0) {
                    this.popTitle="上架总览";
                } else if (this.tabIndex == 1) {
                    this.popTitle="工厂自有款";
                } else if (this.tabIndex == 2) {
                    this.popTitle="设计师合作款";
                }
                this.popVisible=true;
            },
            addShopCar(){
                addToPurCar(this.$store.state.loginUser.comp.id, this.dept_id).then(u=>{
                    this.rows=u.list;
                    this.total=u.total;
                }).catch(err => {
                    this.$message.error(err.message);
                });
            },
        }
    }
</script>
<style>

</style>
<style scoped src="./style.css"></style>
<style scoped>

    div>>> .Sjzl-table .el-table .cell {
        text-align: center;
    }
    div>>> .el-table .cell {
        text-align: center;
    }
    div>>> .el-table td:first-child .cell {
        text-align: left;
    }
    div>>> .Sjzl-table .el-table .el-table_1_column_5 .cell{
        padding: 0;
    }
    div>>> .Sjzl-table .el-table .el-table_1_column_6 .cell{
        padding: 0;
    }
    div>>> .Sjzl-table .el-table .el-table_1_column_7 .cell{
        padding: 0;
    }
    div>>> .Sjzl-table .el-table .el-table_1_column_8 .cell{
        padding: 0;
    }
    div.container>>> .el-dialog {
        min-width: 650px;
    }
    div>>> .el-input-number--mini {
        width: 90px;
    }
    /*----选项卡----*/
    .tab_menu {
        background: #fff;
        padding: 10px 20px;
        margin: 20px;
    }
    .tab_menu .menu_item{
        height: 70px;
        line-height: 70px;
        margin-right:70px;
        cursor: pointer;
        font-size: 14px;
        color: #808080;
    }
    .tab_menu .menu_item.cur{
        color: #4D4D4D;
        border-bottom: 2px solid #4D4D4D;
    }
    .coverImg {
        padding-right: 20px;
    }
    .coverImg img{
        width: 120px;
        height: 120px;
    }
    .text-name {
        text-align: left;
        font-size: 16px;
        font-weight:bold;
        color: #4D4D4D;
        line-height: 22px;
        margin-bottom: 17px;
    }
    .text-type,.text-company,.text-mi {
        text-align: left;
        font-weight:500;
        font-size: 14px;
        color:rgba(128,128,128,1);
        margin-bottom: 10px;
    }
    .text-mi {
        color: #4D4D4D;
    }
    .text-company:last-child {
        margin-bottom: 0;
    }
    .shop-icon {
        text-align: center;
        height: 35px;
        padding: 6px;
        background: #E6E6E6;
        margin-bottom: 1px;
    }
    .shop-icon:last-child {
        margin-bottom: 0px;
    }
    .shop-icon img {
        width: 20px;
        height: 20px;
    }


    
</style>