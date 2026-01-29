<template functional>
  <el-row class="qualification">
    <el-row type="flex" class="qualification-content" :gutter="24">
      <el-col :span="12">
        <el-row class="qualification-content-item">
          <el-col>
            <img
              src="@/assets/images/gov/icon_design_agency.png"
              width="24"
              alt="加载中..."
            />
            <span class="title">合作的设计机构具备</span>
          </el-col>
          <el-col class="item">1、服务范围属于产品设计领域。</el-col>
          <el-col class="item"
            >2、在南康区家具小镇区域内注册,具有独立法人资格和健全规范的财务管理制度,遵守国家法律法规。</el-col
          >
          <el-col class="item"
            >3、与南康区工业(家具)设计中心签订了入驻合作协议。</el-col
          >
          <el-col class="item"
            >4、需在南康区工业(家具)设计中心挂牌并安排设计师常驻办公。</el-col
          >
          <el-col class="item"
            >5、两年内未发生任何侵犯知识产权、版权等违法行为。</el-col
          >
        </el-row>
      </el-col>
      <el-col :span="12">
        <el-row class="qualification-content-item">
          <el-col>
            <img
              src="@/assets/images/gov/icon_furniture_company.png"
              width="24"
              alt="加载中..."
            />
            <span class="title">我要具备</span>
          </el-col>
          <el-col class="item">1、在南康区注册并具有独立法人资格。</el-col>
          <el-col class="item">2、健全规范的财务管理制度。</el-col>
          <el-col class="item">3、合法合规的家具生产企业。</el-col>
          <el-col class="item">4、在本平台上已认证的企业。</el-col>
        </el-row>
      </el-col>
    </el-row>
  </el-row>
</template>
<style lang="less" scoped>
.qualification {
  &-title {
    font-size: 24px;
    color: #262626;
  }

  &-content {
    &-item {
      padding: 10px;
      height: 215px;
      background: #e6f8ff;
      border-radius: 4px;

      .title {
        display: inline-block;
        vertical-align: middle;
        margin-left: 5px;
        font-size: 18px;
        color: #4d4d4d;
      }

      .item {
        margin-top: 10px;
      }
    }
  }

  .image-data {
    margin: 40px 0;
  }

  .service {
    text-align: center;
    font-weight: 500;
  }
}
</style>