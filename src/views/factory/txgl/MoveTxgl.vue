<template>
    <div style="max-width: 300px;margin: 0 auto;padding-top:30px">
        <el-form :model="dataForm" :rules="rules" ref="formCheck" label-width="120px" class="login-form">
            <el-form-item prop="set_id" label="商品分类名称">
                <el-select  v-model="dataForm.set_id" style="width:200px"  placeholder="请选择移动后的商品分类">
                    <el-option v-for="item in series" :key="item.id" :label="item.name" :value="item.id">
                    </el-option>
                </el-select>
            </el-form-item>
            <div class="flex flex-justify-around" style="padding-top:30px;">
                <div><el-button @click="hide('cancel')" style="width: 80px;" type="primary" plain>取消</el-button></div>
                <div><el-button @click="submitForm()" style="width: 80px;" type="primary">提交</el-button></div>
            </div>
        </el-form>
    </div>
</template>
<script>
    import _ from 'lodash';
    import { getSets,moveFromSet } from '@/service/item';
    export default {
        components: {
            
        },
        props: ['dataForm',],
        data() {
            return {
                rules: {
                    set_id: [
                        { required: true, message: '请选择移动后的商品分类', trigger: 'blur' }
                    ],
                },
                series:[],
            }
        },
        watch:{
            dataForm:{
                handler() {
                },
                deep: true
            }
        },
        created() {
            this.getSeries();
            console.log(this.dataForm)
        },
        mounted() {},
        methods: {
            getSeries() {
                getSets({price_type:this.dataForm.price_type}).then(rst => {
                    this.series = rst.filter(item=>item.pid);//过滤出子集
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
                const param = {
                    set_id:this.dataForm.set_id,
                    product_id:this.dataForm.product_id,
                }
                moveFromSet(param).then(rst => {
                    this.hide();
                    this.$message.success("移动成功");
                }).catch(err => {
                    this.$message.error(err.message);
                });
            },1000),
            hide(type) {
                this.$emit('hide',type);
            },
        }
    }
</script>
<style scoped>
    .list>div {
        padding: 5px 0;
    }
    
</style>