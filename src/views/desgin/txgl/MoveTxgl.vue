<template>
    <div style="max-width: 300px;margin: 0 auto;padding-top:30px">
        <el-form :model="ruleForm" :rules="rules" ref="formCheck" label-width="80px" class="login-form">
            <el-form-item prop="set_no" label="商品分类名称">
                <el-select  v-model="ruleForm.set_no" style="width:200px"  placeholder="请选择移动后的商品分类">
                    <el-option v-for="item in series" :key="item.set_no" :label="item.name" :value="item.set_no">
                    </el-option>
                </el-select>
            </el-form-item>
            <div class="flex flex-justify-around" style="padding-top:30px;">
                <div><el-button @click="hide()" style="width: 80px;" type="primary" plain>取消</el-button></div>
                <div><el-button @click="submitForm()" style="width: 80px;" type="primary">提交</el-button></div>
            </div>
        </el-form>
    </div>
</template>
<script>
    import _ from 'lodash';
    import { IMG_URL_PRE } from '@/config';
    import { getSets,moveFromSet } from '@/service/item';
    export default {
        components: {
            
        },
        props: ['form',],
        data() {
            return {
                rules: {
                    set_no: [
                        { required: true, message: '请选择移动后的商品分类', trigger: 'blur' }
                    ],
                },
                ruleForm:{
                    set_no:null,
                    product_no:null,
                },
                series:[],
            }
        },
        watch:{
            form:{
                handler() {
                    this.ruleForm.product_no = this.form.id;
                },
                deep: true
            }
        },
        created() {
            this.ruleForm.product_no = this.form.id;
            console.log(this.ruleForm);
            this.getSeries();
        },
        mounted() {},
        methods: {
            getSeries() {
                getSets({price_type:this.form.type}).then(rst => {
                    this.series = rst;
                }).catch(err => {
                    console.log(err);
                    this.$message.error(err.message);
                });
            },
            submitForm() {
                this.$refs['formCheck'].validate((valid) => {
                    if (valid) {
                        this.submit();
                    }
                });
            },
            submit:_.debounce(function(){
                moveFromSet(this.ruleForm).then(rst => {
                    this.hide();
                    this.$message.success("移动成功");
                }).catch(err => {
                    this.$message.error(err.message);
                });
            },1000),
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
    
</style>