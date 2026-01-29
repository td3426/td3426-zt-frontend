<template>
    <!-- 组件-需求打样详情-应答 -->
    <div style="max-width: 400px;margin: 20px auto 0;" class="list">
        <div>
            <el-form :model="ruleForm" :rules="rules" ref="formCheck" label-width="110px" class="login-form">
                <el-form-item v-if="offers && offers.price" label="实际出价">
                    <div style="width:320px;text-align:center;" class="flex">
                        <div class="flex-1">￥{{offers.price | priceFilt}}</div>
                        <el-button type="text" @click="anewPrice()">重新出价</el-button>
                    </div>
                </el-form-item>
                <el-form-item v-if="flagPrice" prop="price" label="出价">
                    <el-input type="number" style="width:calc(100% - 80px)" min="1" placeholder="请填写出价" v-model="ruleForm.price"></el-input>
                </el-form-item>
                <div style="padding-top:30px;" class="flex flex-justify-around">
                    <el-button type="primary" @click="hide()" style="width: 90px;" plain>取消</el-button>
                    <el-button type="primary" @click="submitForm()" style="width: 90px;">确认</el-button>
                </div>
            </el-form>
        </div>
    </div>
</template>
<script>
    import _ from 'lodash';
    import { peitaoOfferAdd,peitaoOfferModify } from '@/service/want';
    export default {
        props: ["offers"],
        data() {
            return {
                rules: {
                    price: [
                        { required: true, message: '请填写出价', trigger: 'blur' }
                    ],
                },
                ruleForm:{
                    requirementId:this.$route.params.id,
                    price:"",
                },
                flagPrice:true,
            }
        },
        // watch:{
        //     form:{
        //         handler() {
        //             this.ruleForm = this.form;
        //         },
        //         deep: true
        //     }
        // },
        created() {
            this.comp = this.$store.state.loginUser.comp;
            if (this.offers.price) {
                this.flagPrice = false;
            }
            console.log("offers",this.offers);
            console.log("ruleForm",this.ruleForm);
        },
        mounted() {},
        methods: {
            anewPrice () {
                this.flagPrice = true;
            },
            hide() {
                this.$emit("hide");
            },
            submitForm() {
                this.$refs['formCheck'].validate((valid) => {
                    if (valid) {
                        this.submit();
                    }
                });
            },
            submit:_.debounce(function(){
                let _item = _.clone(this.ruleForm);
                console.log(_item);
                let obj = {
                    requirementId:_item.requirementId,
                    dayang:{
                        price: _item.price
                    }
                }
                if (this.offers.price) {
                    obj.id = this.offers.id;
                    if (this.flagPrice) {
                        peitaoOfferModify(obj).then(rst => {
                            this.hide();
                            this.$emit("onSuccess");
                            this.$message.success("提交成功");
                        }).catch(err => {
                            this.$message.error(err.message);
                        });
                    } else {
                        this.hide();
                    }
                } else {
                    peitaoOfferAdd(obj).then(rst => {
                        this.hide();
                        this.$emit("onSuccess");
                        this.$message.success("提交成功");
                    }).catch(err => {
                        this.$message.error(err.message);
                    });
                }
            },1000),
        }
    }
</script>
<style scoped>
    
    .list>>> input[type=number] {
        padding: 0 0 0 15px;
    }
    
</style>