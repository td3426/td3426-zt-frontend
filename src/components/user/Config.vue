<template>
    <el-form :model="ruleForm" :rules="rules" ref="ruleForm" label-width="80px">
        <el-form-item prop="name" label="姓名">
            <el-input v-model="ruleForm.name"></el-input>
        </el-form-item>
        <el-form-item prop="gender" label="性别">
            <el-radio-group v-model="ruleForm.gender">
                <el-radio :label="1">男</el-radio>
                <el-radio :label="2">女</el-radio>
            </el-radio-group>
        </el-form-item>
        <el-form-item label="头像">
            <el-upload class="comp-cert-uploader" action="xx" :show-file-list="false"
                    :accept="uploadAccept" :http-request="uploadLegal" :before-upload="beforeUpload">
                <!-- <img v-if="ruleForm.avatar" :src="imgUrl+ruleForm.avatar" class="comp-cert-logo"> -->
                <i class="el-icon-plus comp-cert-logo-uploader-icon"></i>
            </el-upload>
            <div class="imgList">
                <div v-for="(item,idx) in imgList" :key="idx" @click="imgClick(idx)" :class="{'sel':imgIndex===idx}">
                    <img :src="imgUrl+item" alt="">
                </div>
            </div>
        </el-form-item>
        <el-form-item prop="intro" label="个人介绍">
            <el-input type="textarea" v-model="ruleForm.intro"></el-input>
        </el-form-item>
        <el-form-item prop="phone" label="手机">
            <el-input v-model="ruleForm.phone"></el-input>
        </el-form-item>
        <el-form-item prop="tel" label="座机">
            <el-input v-model="ruleForm.tel"></el-input>
        </el-form-item>
        <el-form-item prop="mail" label="邮箱">
            <el-input v-model="ruleForm.mail"></el-input>
        </el-form-item>
        <el-form-item prop="wechat" label="微信">
            <el-input v-model="ruleForm.wechat"></el-input>
        </el-form-item>
        <el-form-item prop="qq" label="QQ">
            <el-input v-model="ruleForm.qq"></el-input>
        </el-form-item>
        <el-form-item>
            <el-button type="warning" @click="submitForm('ruleForm')">保存</el-button>
        </el-form-item>
    </el-form>
</template>
<script>
    import { modConfig } from '@/service/account';
    import { IMG_URL_PRE } from '@/config';
    import { uploadFile } from '@/service/common';
    export default {
        props: {},
        data() {
            return {
                imgUrl: IMG_URL_PRE,
                uploadAccept: 'image/jpeg,image/gif,image/png',
                imgList:[
                    "/20200310/055f0d12-5067-48c8-a06b-4189f66a2024.png",
                    "/20200310/a8ff326f-374f-43e4-a360-1fef712a8b6e.png",
                ],
                imgIndex:'',
                ruleForm: {
                    name: '',
                    gender: 0,
                    intro: '',
                    phone: '',
                    tel: '',
                    mail: '',
                    wechat: '',
                    qq: ''
                },
                rules: {
                    name: [
                        { required: true, message: '请输入姓名', trigger: 'blur' }
                    ]
                }
            }
        },
        created() {
            this.ruleForm = JSON.parse(JSON.stringify(this.$store.state.loginUser.user));
            this.imgList = [
                "/20200310/b5599a3c-02eb-4454-b6f9-ab4b17bf5364.png",
                "/20200310/489cccc0-6d4e-4b71-82d3-a51046b83824.png",
            ];
        },
        methods: {
            imgClick(index) {
                this.imgIndex = index;
                this.ruleForm.avatar = this.imgList[index];
            },
            uploadLegal(item){
                uploadFile(item.file).then(url=>{
                    // this.ruleForm.avatar=url;
                    this.imgList.unshift(url);
                }).catch(err => {
                    console.log(err);
                    this.$message.error(err.message);
                });
            },
            beforeUpload(file) {
                const isLt2M = file.size / 1024 / 1024 < 10;
                if (!isLt2M) {
                    this.$message.error('上传LOGO图片大小不能超过 10MB!');
                }
                return isLt2M;
            },
            submitForm(formName) {
                this.$refs[formName].validate((valid) => {
                    if (valid) {
                        modConfig(this.ruleForm).then(()=>{
                            this.$emit("success");
                            this.$message.success("保存成功");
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
    .comp-cert-uploader {
        display: inline-block;
        vertical-align: top;
        margin-right: 10px;
    }
    .comp-cert-uploader >>> .el-upload {
        border: 1px dashed #d9d9d9;
        border-radius: 6px;
        cursor: pointer;
        position: relative;
        overflow: hidden;
        width: 100px;
        height: 100px;
    }

    .comp-cert-uploader >>> .el-upload:hover {
        border-color: #409EFF;
    }

    .comp-cert-logo-uploader-icon {
        font-size: 28px;
        color: #8c939d;
        width: 100px;
        height: 100px;
        line-height: 100px;
        text-align: center;
    }

    .comp-cert-logo {
        width: 100px;
        height: 100px;
        display: block;
    }
    .imgList {
        display: inline-block;
        vertical-align: top;
    }
    .imgList>div {
        display: inline-block;
        vertical-align: top;
        width: 100px;
        height: 100px;
        margin-right: 10px;
        position: relative;
        cursor: pointer;
    }
    .imgList>div>img {
        width: 100%;
        height: 100%;
    }
    .imgList>div.sel:before {
        content: '';
        position: absolute;
        bottom: 2px;
        right: 2px;
        width: 28px;
        height: 28px;
        background: url(../../assets/images/user/change-dui.png) no-repeat;
        background-size: 28px 28px;
    }
</style>