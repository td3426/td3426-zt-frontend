<template>
    <div style="background:#fff;">
        <div style="height:591px;overflow-y: auto;">
            <el-table :data="list" style="width:100%">
                <el-table-column prop="name" label="印章持有人">
                </el-table-column>
                <el-table-column prop="name" label="工号">
                </el-table-column>
                <el-table-column prop="name" label="手机号">
                </el-table-column>
                <el-table-column prop="name" label="部门">
                </el-table-column>
                <el-table-column prop="name" label="职位">
                </el-table-column>
                <el-table-column prop="address" label="操作">
                    <template slot-scope="scope">
                        <el-button type="text" size="small" @click="edit(scope.row,scope.$index)">删除</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </div>
        <!-- <div style="padding:15px 0;text-align:right;">
          <el-pagination background
            layout="prev, pager, next"
            :current-page.sync="queryOpt.page"
            :page-size="queryOpt.pagesize"
            :total="total"
          ></el-pagination>
        </div> -->

    </div>
</template>

<script>
    import _ from 'lodash';
    import { IMG_URL_PRE } from '@/config';
    import { xsscShareList } from '@/service/mobile';
    export default {
        components: {
            
        },
        data() {
            return {
                imgUrl: IMG_URL_PRE,
                popVisible: false,
                popTitle: null,
                queryOpt:{
                    page:1,
                    pagesize:15,
                },
                total:0,
                list: [],
            }
        },
        watch: {
            queryOpt: {
                handler() {
                    this.debounceRefreshItems();
                },
                deep: true
            },
        },
        async created() {
            this.debounceRefreshItems = _.debounce(this.refreshItems, 500);
        },
        mounted() {
            this.refreshItems();
        },
        methods: {
            gotolink(path){
                this.$router.push(path);
            },
            refreshItems() {
                console.log('xsscShareList');
                xsscShareList().then(rst => {
                    // this.total = rst.total;
                    this.list = rst;
                    console.log(this.list);
                }).catch(err => {
                    console.log(err);
                    this.$message.error(err.message);
                });
            },
        }
    }
</script>
<style scoped>
    
    
</style>