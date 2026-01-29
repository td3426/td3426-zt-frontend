<template>
    <div style="max-width: 200px;margin: 0 auto;">
        <div v-if="item">
            <el-form ref="formCheck" label-width="100px" class="login-form">
                <el-form-item prop="itemName" label="选择商品">
                    <div class="text">{{item.item.name}}</div>
                </el-form-item>
                <el-form-item prop="giveDate" label="交货时间">
                    <div>{{item.giveDate | moment("YYYY-MM-DD")}}</div>
                </el-form-item>
                <el-form-item prop="price" label="出价">
                    <div>{{item.price | priceFilt}}</div>
                </el-form-item>
                <div style="text-align:center;padding-top:15px;">
                    <el-button type="primary" @click="hide()" style="width: 90px;">确定</el-button>
                </div>
            </el-form>
        </div>
    </div>
</template>
<script>
    import _ from 'lodash';
    import { requireOfferList } from '@/service/want';
    export default {
        components: {},
        props: [],
        data() {
            return {
                queryOpt:{
                    where:{
                        compIds:null,
                    },
                    page:{
                        pageNumber:1,
                        pageCount:10,
                    }
                },
                list:[],
                item:null,
                comp_id:"",
            }
        },
        created() {
            this.comp_id = this.$store.state.loginUser.comp.id;
            this.queryOpt.where.compIds = [this.comp_id];
            this.refreshItems();
        },
        mounted() {},
        methods: {
            refreshItems() {
                console.log('refreshItems');
                requireOfferList(this.$route.params.id,this.queryOpt).then(rst => {
                    if (rst.rows && rst.rows.length>0) {
                        this.list = rst.rows;
                        this.item = this.list[0];
                    }
                    console.log(this.list);
                }).catch(err => {
                    console.log(err);
                });
            },
            hide() {
                this.$emit('hide');
            },
        }
    }
</script>
<style scoped>
    .list>div {
        padding: 5px 0;
    }
    
    div>>> .el-form-item__label {
        color: #808080;
    }
    
</style>