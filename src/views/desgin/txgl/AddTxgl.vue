<template>
    <div>
        <el-form :model="ruleForm" :rules="rules" ref="formCheck" label-width="80px" class="login-form">
            <el-form-item prop="name" label="商品分类名称">
                <el-input placeholder="请输入商品分类名称" style="max-width:240px;" v-model="ruleForm.name"></el-input>
            </el-form-item>
            <el-form-item label="商品分类主图">
                <div style="padding-top:12px;">
                    <UploadImgs v-if="showImgs" v-model="ruleForm.photos" prefix='product/series'></UploadImgs>
                </div>
            </el-form-item>
            <div class="flex flex-justify-around" style="padding-top:30px;">
                <div><el-button @click="hide()" style="width: 80px;" type="primary" plain>取消</el-button></div>
                <div><el-button @click="submitForm()" style="width: 80px;" type="primary">提交</el-button></div>
            </div>
        </el-form>
    </div>
</template>
<script>
    import { IMG_URL_PRE } from '@/config';
    import { addSet,updateSet } from '@/service/item';
    import UploadImgs from '@/components/upload/UploadImgs.vue';
    export default {
        components: {
            UploadImgs
        },
        props: ['form','popTitle'],
        data() {
            return {
                rules: {
                    name: [
                        { required: true, message: '请输入商品分类名称', trigger: 'blur' }
                    ],
                },
                ruleForm:{
                    name:"",
                    // 商品分类类型，0设计版权销售（工厂自有款归到这里），1分成合作销售
                    price_type:"",
                    photos:[],
                },
                checkList:[],
                selectList:[],
                showImgs:false,
            }
        },
        watch:{
            form:{
                handler() {
                    this.ruleForm = this.form;
                    this.showImgs = true;
                },
                deep: true
            }
        },
        created() {
            this.ruleForm = this.form;
            this.showImgs = true;
            console.log(this.ruleForm);
        },
        mounted() {},
        methods: {
            submitForm() {
                this.$refs['formCheck'].validate((valid) => {
                    if (valid) {
                        this.submit();
                    }
                });
            },
            submit(){
                const _loading = this.$loading({
                    lock: true,
                    text: '拼命加载中......',
                });
                if (this.ruleForm.set_no) {
                    updateSet(this.ruleForm).then(rst => {
                        _loading.close();
                        this.hide();
                        this.$message.success("修改成功");
                    }).catch(err => {
                        _loading.close();
                        this.$message.error(err.message);
                    });
                } else {
                    addSet(this.ruleForm).then(rst => {
                        _loading.close();
                        this.hide();
                        this.$message.success("添加成功");
                    }).catch(err => {
                        _loading.close();
                        this.$message.error(err.message);
                    });
                }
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
    
</style>