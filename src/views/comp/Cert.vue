<template>
    <div style="color:rgba(41,41,41,1);background:rgba(255,255,255,1);height: 100%;overflow: auto;">
        <div style="width:85%;margin:0 auto;">
            <el-steps :active="step" finish-status="success" style="margin-top: 30px;">
                <el-step title="企业基本信息"></el-step>
                <el-step title="银行信息"></el-step>
                <el-step title="法人信息"></el-step>
            </el-steps>
            <el-divider></el-divider>
            <div style="width: 400px;margin: 0 auto;">
                <el-form v-if="step==0" :model="ruleForm" :rules="rules1" ref="ruleForm1" label-width="150px">
                    <el-form-item label="企业号" prop="comp_code">
                        <el-input v-model="ruleForm.comp_code" :disabled="true"></el-input>
                    </el-form-item>
                    <el-form-item label="企业名称" prop="name">
                        <el-input v-model="ruleForm.name"></el-input>
                    </el-form-item>
                    <el-form-item label="企业简称" prop="short_name">
                        <el-input v-model="ruleForm.short_name"></el-input>
                    </el-form-item>
                    <el-form-item label="所在地区" prop="region">
                        <!-- <el-cascader :options="options" :value="region" @change="regionChange"
                            :separator="' '">
                        </el-cascader> -->
                        <RegionSelect v-model="ruleForm"></RegionSelect>
                    </el-form-item>
                    <el-form-item label="地址" prop="addr">
                        <el-input v-model="ruleForm.addr"></el-input>
                    </el-form-item>
                    <el-form-item label="LOGO" prop="logo">
                        <el-upload class="comp-cert-uploader" action="xx" :show-file-list="false" :accept="uploadAccept" :http-request="uploadLogo" :before-upload="beforeUpload">
                            <img v-if="ruleForm.logo" :src="imgUrl+ruleForm.logo" class="comp-cert-logo">
                            <i v-else class="el-icon-plus comp-cert-logo-uploader-icon"></i>
                        </el-upload>
                    </el-form-item>
                    <el-form-item label="统一社会信用代码" prop="credit_id_code">
                        <el-input v-model="ruleForm.credit_id_code"></el-input>
                    </el-form-item>
                    <el-form-item label="营业执照" prop="credit_image">
                        <el-upload class="comp-cert-uploader" action="xx" :show-file-list="false" :accept="uploadAccept" :http-request="uploadCredit" :before-upload="beforeUpload">
                            <img v-if="ruleForm.credit_image" :src="imgUrl+ruleForm.credit_image" class="comp-cert-logo">
                            <i v-else class="el-icon-plus comp-cert-logo-uploader-icon"></i>
                        </el-upload>
                    </el-form-item>
                    <el-form-item label="联系人姓名" prop="contact_name">
                        <el-input v-model="ruleForm.contact_name"></el-input>
                    </el-form-item>
                    <el-form-item label="联系人职务" prop="contact_position">
                        <el-input v-model="ruleForm.contact_position"></el-input>
                    </el-form-item>
                    <el-form-item label="联系人手机" prop="contact_mobile">
                        <el-input v-model="ruleForm.contact_mobile"></el-input>
                    </el-form-item>
                    <el-form-item>
                        <el-button type="warning" @click="validBaseInfo">下一步</el-button>
                    </el-form-item>
                </el-form>
                <el-form v-if="step==1" :model="ruleForm" :rules="rules2" ref="ruleForm2" label-width="150px">
                    <el-form-item label="对公账户" prop="bank_id_code">
                        <el-input v-model="ruleForm.bank_id_code"></el-input>
                    </el-form-item>
                    <el-form-item label="确认账户" prop="c_bank_id_code">
                        <el-input v-model="ruleForm.c_bank_id_code"></el-input>
                    </el-form-item>
                    <el-form-item label="开户银行" prop="bank_name">
                        <el-input v-model="ruleForm.bank_name"></el-input>
                    </el-form-item>
                    <el-form-item label="开户支行" prop="bank_subbranch">
                        <el-input v-model="ruleForm.bank_subbranch"></el-input>
                    </el-form-item>
                    <el-form-item>
                        <el-button @click="back">上一步</el-button>
                        <el-button type="warning" @click="validBankInfo">下一步</el-button>
                    </el-form-item>
                </el-form>
                <el-form v-if="step==2" :model="ruleForm" :rules="rules3" ref="ruleForm3" label-width="150px">
                    <el-form-item label="法人姓名" prop="legal_name">
                        <el-input v-model="ruleForm.legal_name"></el-input>
                    </el-form-item>
                    <el-form-item label="法人身份证号码" prop="legal_id_code">
                        <el-input v-model="ruleForm.legal_id_code"></el-input>
                    </el-form-item>
                    <el-form-item label="法人手机号" prop="legal_mobile">
                        <el-input v-model="ruleForm.legal_mobile"></el-input>
                    </el-form-item>
                    <el-form-item label="证件照片" prop="legal_id_front">
                        <el-upload class="comp-cert-uploader" action="xx" :show-file-list="false" :accept="uploadAccept" :http-request="uploadLegal" :before-upload="beforeUpload">
                            <img v-if="ruleForm.legal_id_front" :src="imgUrl+ruleForm.legal_id_front" class="comp-cert-logo">
                            <i v-else class="el-icon-plus comp-cert-logo-uploader-icon"></i>
                        </el-upload>
                    </el-form-item>
                    <el-form-item>
                        <el-button @click="back">上一步</el-button>
                        <el-button type="warning" @click="submitForm">提交认证</el-button>
                    </el-form-item>
                </el-form>
            </div>
        </div>
        <!-- 弹出框 -->
        <el-dialog title="温馨提示" :visible.sync="popVisible">
            <div style="font-weight:500;text-align: center;">
                <div style="color:rgba(41,41,41,1);font-size:16px;margin-top:40px;">恭喜！资料提交成功</div>
                <div style="color:rgba(77,77,77,1);font-size:14px;margin-top:20px;">企业信息审核需要一定时间，请进入"企业基本信息","银行信息","法人信息"页面查看审核情况</div>
                <el-divider></el-divider>
                <el-button type="warning" @click="popVisible=false" style="margin:30px auto;">知道了</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
    import {IMG_URL_PRE} from '@/config'
    // import options from './country-level2-data';
    import { setCompanyInfo,getCompInfoById } from '@/service/company';
    import { uploadFile,setLocalStorge,getLocalStorge } from '@/service/common';
    import RegionSelect from '@/components/region/Index.vue'

    export default {
        components:{
            RegionSelect
        },
        props: {

        },
        computed: {
            // region(){
            //     return [this.ruleForm.province,this.ruleForm.city];
            // }
        },
        data() {
            return {
                imgUrl:IMG_URL_PRE,
                uploadAccept: 'image/jpeg,image/gif,image/png',
                ruleForm: {
                    comp_code: null,
                    name: null,
                    short_name: null,
                    province: null,
                    city: null,
                    addr: null,
                    logo: null,
                    credit_id_code: null,
                    credit_image: null,
                    contact_name: null,
                    contact_position: null,
                    contact_mobile: null,
                    bank_id_code: null,
                    c_bank_id_code: null,
                    bank_name: null,
                    bank_subbranch: null,
                    legal_name: null,
                    legal_id_code: null,
                    legal_mobile: null,
                    legal_id_front: null
                },
                rules1: {
                    name: [
                        { required: true, message: '请输入企业名称', trigger: 'blur' }
                    ],
                    credit_id_code: [
                        { required: true, message: '请输入统⼀社会信⽤代码', trigger: 'blur' }
                    ],
                    credit_image: [
                        { required: true, message: '请上传统⼀社会信⽤代码证件照', trigger: 'blur' }
                    ]
                },
                rules2: {
                    bank_id_code: [
                        { required: true, message: '请输入对公银⾏帐号', trigger: 'blur' }
                    ],
                    bank_name: [
                        { required: true, message: '请输入对公银⾏名称', trigger: 'blur' }
                    ],
                    bank_subbranch: [
                        { required: true, message: '请输入开户⽀⾏名称', trigger: 'blur' }
                    ]
                },
                rules3: {
                    legal_name: [
                        { required: true, message: '请输入法⼈姓名', trigger: 'blur' }
                    ],
                    legal_id_code: [
                        { required: true, message: '请输入法⼈身份证号码', trigger: 'blur' }
                    ],
                    legal_id_front: [
                        { required: true, message: '请输入法⼈身份证正⾯照⽚', trigger: 'blur' }
                    ],
                    legal_mobile: [
                        { required: true, message: '请输入法⼈⼿机号(仅⽀持国内运营商)', trigger: 'blur' }
                    ]
                },
                //存放城市数据
                // options: options,
                step: 0,
                autoSave:null,
                popVisible:false
            }
        },
        async created() {
            let tempCompCert = await getLocalStorge('tempCompCert');
            console.log(tempCompCert);
            let existComp=this.$store.state.loginUser.comp;
            // try{
            //     existComp = await getCompInfoById(this.$store.state.loginUser.comp.id);
            // }catch(err){
            //     console.log(err);
            // }
            Object.assign(this.ruleForm,existComp);
            this.ruleForm.comp_id=existComp.id;
            if(existComp && existComp.cert_stat==0 && tempCompCert && tempCompCert.comp_id==existComp.id){
                Object.assign(this.ruleForm,tempCompCert);
            }
            this.autoSave = setInterval(() => {
                let hasValue = Object.values(this.ruleForm).filter(r=>{return (r && r.length>0);}).length>0;
                if(hasValue){
                    setLocalStorge('tempCompCert',this.ruleForm).then();
                }
            }, 2000);
        },
        mounted() {
            
        },
        destroyed() {
            if(this.autoSave) clearInterval(this.autoSave);
        },
        methods: {
            back() {
                this.step--;
            },
            // regionChange(region) {
            //     this.ruleForm.province=region[0];
            //     this.ruleForm.city=region[1];
            // },
            uploadLogo(item){
                uploadFile(item.file).then(url=>{
                    this.ruleForm.logo=url;
                }).catch(err => {
                    console.log(err);
                    this.$message.error(err.message);
                });
            },
            uploadCredit(item){
                uploadFile(item.file).then(url=>{
                    this.ruleForm.credit_image=url;
                }).catch(err => {
                    console.log(err);
                    this.$message.error(err.message);
                });
            },
            uploadLegal(item){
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
            validBaseInfo() {
                this.$refs['ruleForm1'].validate((valid) => {
                    if(valid){
                        this.step = 1;
                    }
                });
            },
            validBankInfo() {
                this.$refs['ruleForm2'].validate((valid) => {
                    if(valid){
                        this.step = 2;
                    }
                });
            },
            submitForm() {console.log(this.ruleForm);
                this.$refs['ruleForm3'].validate((valid) => {
                    if (valid) {
                        console.log(this.ruleForm);
                        setCompanyInfo(this.ruleForm).then(rst => {
                            if (rst.verify_url) {
                                window.open(rst.verify_url);
                            }
                            this.popVisible=true;
                            this.$router.push('/center');
                        }).catch(err => {
                            this.$message.error(err.message);
                        })
                    } else {
                        console.log('error submit!!');
                        return false;
                    }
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
    
</style>