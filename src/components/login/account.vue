<template>
  <div>
    <el-form :model="ruleForm" :rules="rules" ref="ruleForm" class="login-form">
      <el-form-item prop="mobile">
        <el-input
          placeholder="请输入手机号"
          v-model="ruleForm.mobile"
          :maxlength="11"
        ></el-input>
      </el-form-item>
      <el-form-item prop="passwd">
        <el-input
          placeholder="请输入密码"
          v-model="ruleForm.passwd"
          show-password
        ></el-input>
      </el-form-item>
      <el-form-item style="margin-bottom: 15px" prop="captcha">
        <el-input
          v-model="ruleForm.captcha"
          placeholder="请输入图形验证码"
          class="reg-create-captcha-ipt"
        >
          <div
            slot="append"
            v-bind:style="{ background: captchaBg }"
            class="captcha-img"
            @click="refreshCaptcha"
          ></div>
        </el-input>
      </el-form-item>
      <div style="margin-bottom: 20px" class="flex">
        <div class="flex-1">
          <el-checkbox
            style="
              padding: 5px 0;
              font-size: 12px;
              color: #808080;
              line-height: 19px;
            "
            v-model="ruleForm.remember"
            >记住密码登录</el-checkbox
          >
        </div>
        <a @click="forget" style="line-height: 30px">忘记密码？</a>
      </div>
    </el-form>
    <div style="margin-bottom: 10px">
      <el-button
        @click="submitForm('ruleForm')"
        @keyup.enter="submitForm('ruleForm')"
        style="width: 100%"
        type="primary"
        round
        >登录</el-button
      >
    </div>
    <div>
      <el-button type="text" style="width: 100%;margin-bottom: 10px;" @click="regist"
        >立即注册</el-button
      >
    </div>
    <!-- 规范对接：可信身份认证按钮（样式统一） -->
    <div style="margin-bottom: 10px">
      <el-button 
        style="width: 100%" 
        round
        @click="gotoProvinceAuthPage"
        type="primary"
      >
        江西省可信身份认证系统登录
      </el-button>
    </div>
  </div>
</template>

<style>
.reg-create-captcha-ipt .el-input-group__append {
  padding: 0 !important;
  overflow: hidden;
}
</style>

<script>
import { getCaptCha } from "@/service/common";
import { getUser } from "@/service/blc";
import { phoneReg } from "@/utils";
import { Base64 } from "js-base64";
import { loginByMobileAndPwd, createMobileAccountAgo } from "@/service/account";

// 省统一身份认证系统基础地址（规范文档2.1定义）
const AUTH_BASE_URL = "https://sfrz.ganzhou.gov.cn:8090/boot";
// 对接配置（需替换为你的实际client_id和client_secret）
const CLIENT_CONFIG = {
  clientId: "7s0MO4PquKXImbLWQ2VjHY6i",
  clientSecret: "你的client_secret（联系省平台获取）",
  redirectUri: "http://ztvue.nk001.com/login"
};

export default {
  props: {},
  data() {
    var checkPhone = (rule, value, callback) => {
      if (!value) {
        return callback(new Error("请输入手机号"));
      } else {
        const reg = phoneReg;
        if (reg.test(value)) {
          createMobileAccountAgo({
            mobile: this.ruleForm.mobile,
          })
            .then((rst) => {
              if (rst.reg == 0) {
                return callback(new Error("该手机号尚未注册"));
              } else {
                callback();
              }
            })
            .catch((err) => {
              console.log(err);
              callback();
            });
        } else {
          return callback(new Error("请输入正确的手机号"));
        }
      }
    };
    return {
      ruleForm: {
        mobile: "",
        passwd: "",
        captcha: "",
        captchaToken: "",
        remember: false,
      },
      rules: {
        mobile: [{ validator: checkPhone, trigger: "blur" }],
        passwd: [{ required: true, message: "请输入密码", trigger: "blur" }],
        captcha: [
          { required: true, message: "请输入图形验证码", trigger: "blur" },
        ],
      },
      captchaBg: null,
      // 规范对接：省平台登录地址（文档2.1.2定义）
      provinceLoginUrl: `${AUTH_BASE_URL}/admin/login/trust?response_type=code&client_id=${CLIENT_CONFIG.clientId}&redirect_uri=${encodeURIComponent(CLIENT_CONFIG.redirectUri)}`
    };
  },
  created() {},
  mounted() {
    // 原有快捷键登录逻辑
    let _self = this;
    this.$parent.$refs.frame.onkeydown = function (e) {
      let key = window.event.keyCode;
      if (key == 13 || key == 100) {
        _self.submitForm("ruleForm");
      }
    };
    this.refreshCaptcha();

    // 规范对接：页面挂载时解析回调的code，触发登录流程（文档1.1.2流程）
    const authCode = this.getUrlParam("code");
    if (authCode) {
      // 清除URL中的code，避免重复处理
      window.history.replaceState({}, document.title, window.location.pathname);
      // 执行规范流程：code→token→用户信息
      this.processAuthFlow(authCode);
    }
  },
  methods: {
    goto(path) {
      this.$router.push(path);
    },
    refreshCaptcha() {
      getCaptCha()
        .then((rsp) => {
          this.captchaBg = `url('data:image/svg+xml,${encodeURIComponent(
            rsp.svg
          )}') no-repeat center`;
          this.ruleForm.captchaToken = rsp.token;
        })
        .catch((err) => {
          this.$message.error(err.message);
        });
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          if (this.ruleForm.remember) {
            this.ruleForm.remember = 1;
          }
          loginByMobileAndPwd(this.ruleForm)
            .then((res) => {
              getUser({
                phoneOrOpenid: this.ruleForm.mobile,
                password: Base64.encode(this.ruleForm.passwd),
                orgId: res.comp.id,
                tenantId: 0,
              });
              this.$emit("success");
            })
            .catch((err) => {
              this.ruleForm.remember = true;
              this.refreshCaptcha();
              this.$message.error(err.message);
              return false;
            });
        } else {
          this.refreshCaptcha();
          console.log("error submit!!");
          return false;
        }
      });
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
    regist() {
      this.$emit("register");
    },
    forget() {
      this.$emit("onForget");
    },

    // 规范对接1：跳转省平台登录页（文档2.1.1接口描述）
    gotoProvinceAuthPage() {
      window.location.href = this.provinceLoginUrl;
    },

    // 规范对接2：URL参数解析工具
    getUrlParam(paramName) {
      const search = window.location.search.slice(1);
      const paramMap = new URLSearchParams(search);
      return paramMap.get(paramName);
    },

    // 规范对接3：核心流程（code→token→用户信息，文档1.1.4开发指引）
    async processAuthFlow(code) {
      try {
        // 步骤1：用code换access_token（文档2.2授权码模式）
        const tokenRes = await this.getAccessTokenByCode(code);
        const { access_token: accessToken } = tokenRes;
        if (!accessToken) throw new Error("获取令牌失败");

        // 步骤2：用token获取用户主体信息（文档3.1接口）
        const userMainInfo = await this.getUserMainInfoByToken(accessToken);
        const { userType, mobile, idcardname } = userMainInfo.data;
        if (!userType) throw new Error("获取用户类型失败");

        // 步骤3：根据用户类型获取详细信息（文档3.2/3.3接口）
        let userDetailInfo;
        if (userType === "1") {
          // 个人用户
          userDetailInfo = await this.getPersonUserDetail(accessToken);
        } else if (userType === "2") {
          // 法人用户
          userDetailInfo = await this.getCorpUserDetail(accessToken);
        } else {
          throw new Error("不支持的用户类型");
        }

        // 步骤4：业务系统登录（复用原有逻辑）
        await this.doBusinessLogin(userDetailInfo.data, mobile, idcardname);
      } catch (err) {
        this.$message.error(`可信身份登录失败：${err.message || "系统异常"}`);
        this.refreshCaptcha();
      }
    },

    // 规范对接4：调用/token接口换令牌（文档2.2.2请求规范）
    getAccessTokenByCode(code) {
      const basicAuth = Base64.encode(`${CLIENT_CONFIG.clientId}:${CLIENT_CONFIG.clientSecret}`);
      return this.$axios({
        url: `${AUTH_BASE_URL}/admin/oauth/token`,
        method: "POST",
        headers: {
          "Authorization": `Basic ${basicAuth}`,
          "Content-Type": "application/x-www-form-urlencoded"
        },
        params: {
          grant_type: "authorization_code",
          code: code,
          redirect_uri: CLIENT_CONFIG.redirectUri
        }
      });
    },

    // 规范对接5：获取用户主体信息（文档3.1接口）
    getUserMainInfoByToken(token) {
      return this.$axios({
        url: `${AUTH_BASE_URL}/uias/current/extUser`,
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });
    },

    // 规范对接6：获取个人用户详细信息（文档3.2接口）
    getPersonUserDetail(token) {
      return this.$axios({
        url: `${AUTH_BASE_URL}/admin/jxzwfww/findOutsideUserByToken`,
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
    },

    // 规范对接7：获取法人用户详细信息（文档3.3接口）
    getCorpUserDetail(token) {
      return this.$axios({
        url: `${AUTH_BASE_URL}/admin/jxzwfww/findCorUserByToken`,
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
    },

    // 规范对接8：业务系统登录（复用原有逻辑）
    async doBusinessLogin(userDetail, mobile, userName) {
      // 调用业务系统登录接口（若需绑定账号，此处可添加无感绑定逻辑）
      const loginRes = await this.$axios({
        url: "/api/business/login/trust",
        method: "POST",
        data: {
          userId: userDetail.uuid, // 省平台用户唯一ID
          mobile: mobile || userDetail.mobile,
          userName: userName || userDetail.name,
          userType: userDetail.userType || userDetail.cortype,
          source: "江西省可信身份认证系统"
        }
      });

      // 复用原有getUser逻辑获取业务系统用户信息
      await getUser({
        phoneOrOpenid: mobile || userDetail.mobile,
        orgId: loginRes.comp.id,
        tenantId: 0
      });

      this.$message.success("可信身份认证登录成功");
      this.$emit("success");
    }
  },
};
</script>

<style scoped>
.captcha-img {
  height: 38px;
  background-size: 100% 100% !important;
  width: 130px;
  cursor: pointer;
}
</style>