<template>
    <div style="max-width:400px;margin:0 auto;">
        <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="80px">
            <el-form-item prop="mp" label="新手机号">
                <el-input v-model="ruleForm.mp" :maxlength="11"></el-input>
            </el-form-item>
            <el-form-item prop="sms">
                <el-input placeholder="请输入短信验证码" v-model="ruleForm.sms">
                    <template slot="append">
                        <div v-if="invsec<=0" @click="getMobileCode" style="cursor: pointer;">获取验证码</div>
                        <div v-if="invsec>0">{{invsec}}秒后重试</div>
                    </template>
                </el-input>
            </el-form-item>
            <el-form-item>
                <el-button type="warning" @click="submitForm('ruleForm')">确定</el-button>
            </el-form-item>
        </el-form>
    </div>
</template>
<script>
    import { sendSmsCode } from '@/service/common';
    import { modMp } from '@/service/account';
    export default {
        props: {

        },
        data() {
            var checkPhone = (rule, value, callback) => {
                if (!value) {
                return callback(new Error('请输入手机号'));
                } else {
                    const reg = /^1[3|4|5|7|8][0-9]\d{8}$/
                    if (reg.test(value)) {
                        callback();
                    } else {
                        return callback(new Error('请输入正确的手机号'));
                    }
                }
            };
            return {
                ruleForm: {
                    mp: '',
                    sms: ''
                },
                rules: {
                    mp: [{validator: checkPhone, trigger: 'blur'}],
                    sms: [
                        { required: true, message: '请输入短信验证码', trigger: 'blur' }
                    ],
                },
                invsec: 0,
                timer: null,
            }
        },
        methods: {
            getMobileCode() {
                sendSmsCode(this.ruleForm.mp).then(() => {
                    this.invsec = 60;
                    this.timer = setInterval(() => {
                        if (this.invsec == 0) {
                            clearInterval(this.timer);
                            return;
                        }
                        this.invsec--;
                    }, 1000);
                }).catch(err => {
                    console.log(err);
                    this.$message.error(err.message);
                })
            },
            submitForm(formName) {
                this.$refs[formName].validate((valid) => {
                    if (valid) {
                        modMp(this.ruleForm.mp,this.ruleForm.sms).then(()=>{
                            this.$emit("success");
                        }).catch(err=>{
                            this.$message.error(err.message);
                        });
                    } else {
                        console.log('error submit!!');
                        return false;
                    }
                });
            },
            resetForm(formName) {
                this.$refs[formName].resetFields();
            }
        }
    }
</script>
<style scoped>

</style>