<template>
    <div v-if="order" class="info-list">
        <div class="flex flex-align-center">
            <span>申请公司：</span>{{$store.state.loginUser.comp.name}}
        </div>
        <div class="flex flex-align-center">
            <span>付款发票：</span>
            <el-upload v-if="editing" class="comp-cert-uploader" action="xx" :show-file-list="false"
                :accept="uploadAccept" :http-request="uploadImg" :before-upload="beforeUpload">
                <img v-if="order.legal_id_front" :src="imgUrl+order.legal_id_front" class="comp-cert-logo">
                <i v-else class="el-icon-plus comp-cert-logo-uploader-icon"></i>
            </el-upload>
            <div v-else
                style="width:160px;height:160px;border:1px dashed rgba(204,204,204,1);overflow: hidden;display: inline-block;">
                <img v-if="order.logo" :src="imgUrl+order.legal_id_front" style="width: 100%;height: 100%;">
            </div>
        </div>
        <div v-if="editing" class="flex flex-justify-around">
            <el-button type="primary" @click="save">立即申请</el-button>
        </div>
    </div>
</template>

<script>
    import { IMG_URL_PRE } from '@/config'
    import { saveSjfsq } from '@/service/factory';
    import { uploadFile } from '@/service/common';
    export default {
        props: {
            order:Object,
            editing:Boolean
        },
        data() {
            return {
                imgUrl: IMG_URL_PRE,
                uploadAccept: 'image/jpeg,image/gif,image/png', 
            }
        },
        async created() {
            // this.tableData = await getCompInfoById(this.$store.state.loginUser.comp.id);

        },
        methods: {
            uploadImg(item){
                uploadFile(item.file).then(url=>{
                    this.ruleForm.legal_id_front=url;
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
            save() {
                saveSjfsq(this.order).then(()=>{
                    this.$emit("success");
                }).catch(err=>{
                    this.$message.error(err.message);
                });
            }
        }
    }
</script>
<style>
    .comp-cert-uploader .el-upload {
        border: 1px dashed #d9d9d9;
        border-radius: 6px;
        cursor: pointer;
        position: relative;
        overflow: hidden;
        width: 178px;
        height: 178px;
    }

    .comp-cert-uploader .el-upload:hover {
        border-color: #409EFF;
    }

    .comp-cert-logo-uploader-icon {
        font-size: 28px;
        color: #8c939d;
        width: 178px;
        height: 178px;
        line-height: 178px;
        text-align: center;
    }

    .comp-cert-logo {
        width: 178px;
        height: 178px;
        display: block;
    }
</style>
<style scoped>
    .info-list {
        font-size: 14px;
        font-weight: 500;
        color: rgba(128, 128, 128, 1);
        width: 90%;
        padding: 10px 20px;
        margin: 0 auto;
    }

    .info-list>div {
        padding: 10px;
    }

    .info-list>div>span {
        color: rgba(77, 77, 77, 1);
        width: 150px;
        text-align: right;
        display: inline-block;
    }
</style>