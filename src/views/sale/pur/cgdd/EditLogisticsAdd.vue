<template>
  <el-dialog
    :title="title"
    :width="900"
    :visible="visible"
    :confirmLoading="confirmLoading"
    :body-style="{ padding: '24px 48px' }"
    :destroyOnClose="true"
    @ok="handleSubmit"
    @cancel="handleCancel"
  >
    <!-- <a-spin :spinning="confirmLoading">
      
    </a-spin> -->
    <div>
        <el-form @submit="handleSubmit" :form="form" class="form">
          <el-row class="form-row" :gutter="8">
            <el-col :span="8">
              <el-form-item
                label="物品类别"
                :labelCol="{ span: 7 }"
                :wrapperCol="{ span: 16 }"
                required
              >
                <el-cascader
                  :options="options"
                  v-model="cascaderData"
                  placeholder="请选择"
                  change-on-select
                  :allowClear="true"
                  @change="handleChange"
                  :fieldNames="fieldNames"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                label="物品名称"
                :labelCol="{ span: 7 }"
                :wrapperCol="{ span: 16 }"
                required
              >
                <el-input
                  v-model="ipt.goodsName"
                  placeholder="请输入"
                  allowClear
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                label="规格"
                :labelCol="{ span: 7 }"
                :wrapperCol="{ span: 16 }"
                required
              >
                <el-input
                  v-model="ipt.specifications"
                  placeholder="请输入"
                  allowClear
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                label="单位"
                :labelCol="{ span: 7 }"
                :wrapperCol="{ span: 16 }"
              >
                <el-input v-model="ipt.unit" placeholder="请输入" allowClear />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                label="型号"
                :labelCol="{ span: 7 }"
                :wrapperCol="{ span: 16 }"
                required
              >
                <el-input
                  v-model="ipt.goodsType"
                  placeholder="请输入"
                  allowClear
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                label="颜色"
                :labelCol="{ span: 7 }"
                :wrapperCol="{ span: 16 }"
              >
                <el-input v-model="ipt.color" placeholder="请输入" allowClear />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                label="尺寸"
                :labelCol="{ span: 7 }"
                :wrapperCol="{ span: 16 }"
              >
                <el-input v-model="ipt.size" placeholder="请输入" allowClear />
              </el-form-item>
            </el-col>
            <el-col :span="16" :style="{ marginTop: '5px', textAlign: 'right' }">
              <el-button type="primary" @click="submit">确认</el-button>
            </el-col>
          </el-row>
          <el-row class="form-row" :gutter="8">
            <el-table
              @change="handleTableChange"
              :rowSelection="rowSelection"
              :row-key="(record) => record.id"
              :columns="columns"
              :data-source="tableData1"
              :pagination="pagination"
              :loading="tableLoading"
              bordered
            >
              <!-- <span slot="goodsPicture" slot-scope="text, record">
                <img v-if='record.goosPicUrl' :src="record.goosPicUrl" style="height: 21px;"/>
                <div v-else>暂无图片</div>
              </span>-->
              <span slot="serial" slot-scope="text, record, index">{{
                index + 1
              }}</span>
              <template slot="del" slot-scope="text, record, index">
                <a @click="del(index)">删除</a>
              </template>
            </el-table>
          </el-row>
        </el-form>
      </div>
  </el-dialog>
</template>

<script>

export default {
  name: "MyMailAddForm",
  data() {
    return {
      cascaderData: [],
      fieldNames: {
        label: "goodsType",
        value: "goodsType",
        children: "children",
      },
      isSearch: false,
      visible: false,
      confirmLoading: false,
      title: "添加物品信息",
      tableLoading: false,
      selectedRowKeys: [],
      selectedRows: [],
      goodsTypeList: [],
      pagination: {
        current: 1,
        pageSize: 10,
        total: 0,
        defaultCurrent: 1,
        defaultPageSize: 10,
        pageSizeOptions: ["10", "20", "30", "40"],
        showSizeChanger: false,
      },
      tableData1: [],
      columns: [
        {
          title: "序号",
          width: 50,
          scopedSlots: { customRender: "serial" },
        },
        {
          title: "物品类别",
          dataIndex: "goodsCode",
        },
        {
          title: "物品名称",
          dataIndex: "goodsName",
        },
        {
          title: "规格",
          dataIndex: "specifications",
        },
        // {
        //   title: '物品图片',
        //   dataIndex: 'goodsPicture',
        //   scopedSlots: { customRender: 'goodsPicture' }
        // },
        {
          title: "单位",
          dataIndex: "unit",
        },
        {
          title: "型号",
          dataIndex: "goodsType",
          // customRender: (text) => {
          //   const value = this.goodsTypeList.filter(
          //     (item) => item.value === text
          //   );
          //   return value.length ? value[0].label : text;
          // },
        },
        {
          title: "颜色",
          dataIndex: "color",
        },
        {
          title: "尺寸",
          dataIndex: "size",
        },
        {
          title: "操作",
          dataIndex: "del",
          scopedSlots: { customRender: "del" },
        },
      ],
      initParams: {
        search: {},
        pageIndex: 1,
        pageSize: 10,
        noCount: false,
      },
      ipt: {
        goodsCode: [], //物品编号
        goodsName: "", //物品名称
        specifications: "", //规格
        unit: "", //单位
        goodsType: "", //型号
        color: "",
        size: "",
      },
      form: this.$form.createForm(this),
      vm: {
        //条件及分页参数，如有要求后面可以分开
        search: {
          PreId: "", //父级id
          GoodsType: "", //物品类别名称
          GoodsTypeId: "", //是否审核
          isDeleted: 1,
        },
        pageIndex: 1, //当前页
        pageSize: 10, //分页大小
        total: 0,
        noCount: false,
        orderBy: "",
        countSql: "",
      },
      select: "",
      options: [],
      searchNew: {
        goodsType: "",
        goodsTypeId: "",
        isDeleted: "",
      },
    };
  },
  computed: {
    rowSelection() {
      return {
        onChange: (selectedRowKeys, selectedRows) => {
          this.selectedRowKeys = selectedRowKeys;
          this.selectedRows = selectedRows;
        },
        selectedRowKeys: this.selectedRowKeys,
        getCheckboxProps: (record) => ({
          props: {
            name: record.name,
          },
        }),
      };
    },
  },
  methods: {
    handleChange(value) {
      this.ipt.goodsCode = value[value.length - 1];
    },
    async getSelect() {
      let MyMail = new MyMailController();
      let res = await MyMail.PagingGoodsTypeSelectNewToDal(this.searchNew);
      if (!res.success) {
        this.e(res.msg);
      } else {
        this.options = res.content.map((item) => {
          return item;
        });
      }
    },
    add() {
      this.visible = true;
      this.pagination.current = 1;
      this.form.resetFields();
    },
    resetForm() {
      this.queryParams = {
        search: {
          GoodsCode: "", //物品编号
          GoodsName: "", //物品名称
        },
        pageIndex: 1,
        pageSize: 10,
        noCount: false,
      };
      this.initParams = {
        search: {},
        pageIndex: 1,
        pageSize: 10,
        noCount: false,
      };
    },
    handleTableChange(pagination) {
      this.queryParams.pageIndex = pagination.current;
      this.queryParams.pageSize = pagination.pageSize;

      this.initParams.pageIndex = pagination.current;
      this.initParams.pageSize = pagination.pageSize;

      this.pagination.current = pagination.current;
      this.pagination.pageSize = pagination.pageSize;

    },
    handleSubmit() {
      this.confirmLoading = true;
      if (this.tableData1.length === 0) {
        this.confirmLoading = false;
        return this.$message.warning("请至少选择一个物品");
      } else {
        this.$emit("selected", this.tableData1);
        this.handleCancel();
        this.tableData1 = [];
        this.pagination = {
          current: 1,
          pageSize: 10,
          total: 0,
          defaultCurrent: 1,
          defaultPageSize: 10,
          pageSizeOptions: ["10", "20", "30", "40"],
          showSizeChanger: false,
        };
      }
    },
    handleCancel() {
      this.visible = false;
      this.confirmLoading = false;
      this.form.resetFields();
      this.resetForm();
    },
    async initDic() {
      let Common = new CommonController();
      let res = await Common.PagingDictionaries("GoodsType");
      if (res.success) {
        this.goodsTypeList = res.content.datas.map((item) => {
          return {
            label: item.name,
            value: parseInt(item.value),
          };
        });
      }
      // })
      // .catch(err => {
      //   this.$message.error(err);
      // });
    },
    // 确认按钮
    submit() {
      if (this.ipt.goodsCode == "") {
        this.$message.error("请选择物品类别");
      } else if (this.ipt.goodsName == "") {
        this.$message.error("请填写物品名称");
      } else if (this.ipt.goodsType == "") {
        this.$message.error("请填写型号");
      } else if (this.ipt.specifications == "") {
        this.$message.error("请填写规格");
      } else {
        let obj = {};
        for (var key in this.ipt) {
          let oldVal = this.ipt[key];
          obj[key] = oldVal;
        }
        obj.id = this.tableData1.length + 1;
        this.tableData1.push(obj);
        this.selectedRowKeys.push(obj.id);
        this.selectedRows.push(obj);

        Object.keys(this.ipt).forEach((key) => {
          this.ipt[key] = "";
        });
        this.cascaderData = [];
      }
    },
    del(key) {
      this.tableData1.splice(key, 1);
    },
  },
  created() {
    this.initDic();
    this.getSelect();
  },
};
</script>

<style lang="scss" scoped>
/deep/.ant-table-thead > tr > th,
/deep/.ant-table-tbody > tr > td {
  padding: 8px;
}
</style>
