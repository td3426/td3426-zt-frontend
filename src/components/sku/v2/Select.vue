<template>
  <div>
    <el-form :model="ruleForm" ref="ruleForm" :rules="rules" label-width="100px">
      <div class="block-bg">
          <el-form-item label="材质" prop="material">
            <el-select v-model="ruleForm.material" multiple placeholder="请选择" style="width:350px">
              <el-option v-for="item in materials" :key="item.id" :label="item.name" :value="item.id"></el-option>
            </el-select>
            <el-button @click="edit(1)" style="margin-left:60px" type="primary" plain>管理自定义属性值</el-button>
        </el-form-item>
        <el-form-item style="margin-bottom:0;" label="颜色" prop="color">
            <el-select v-model="ruleForm.color" multiple placeholder="请选择" style="width:350px">
              <el-option v-for="item in colors" :key="item.id" :label="item.name" :value="item.id"></el-option>
            </el-select>
            <el-button @click="edit(2)" style="margin-left:60px" type="primary" plain>管理自定义属性值</el-button>
        </el-form-item>
      </div>
      <!-- <div class="block-bg">
        <el-form-item style="margin-bottom:0;"
            v-for="(attr, index) in ruleForm.attrs"
            :key="index"
            :prop="'attrs.' + index + '.value'"
            :rules="rules.attr"
            :label="attr.name">
          <el-select v-model="attr.value" multiple placeholder="请选择" style="width:400px">
              <el-option v-for="item in attr.items" :key="item.id" :label="item.value" :value="item"></el-option>
          </el-select>
          <el-button @click="edit()" style="margin-left:50px" type="primary" plain>管理自定义属性值</el-button>
        </el-form-item>
      </div> -->
      <div v-if="ruleForm.attrs && ruleForm.attrs.length>0">
        <el-form-item style="margin-bottom:10px;padding:20px 0" class="block-bg"
            v-for="(attr,idx) in ruleForm.attrs" :key=idx 
            :prop="'attrs.' + idx + '.value'"
            :rules="rules.attr"
            :label="attr.name">
          <div class="flex-1 flex flex-align-center">
            <el-select v-model="attr.value" multiple placeholder="请选择" style="width:350px">
                <el-option v-for="item in attr.items" :key="item.id" :label="item.value" :value="item"></el-option>
            </el-select>
            <el-button @click="edit(3,attr,idx)" style="margin:0 60px" type="primary" plain>管理自定义属性值</el-button>
            <div>
              <a @click="del(idx)" style="font-size:14px;color:#5074EE;">删除规格</a>
            </div>
          </div>
        </el-form-item>
      </div>
      <div class="block-bg flex flex-align-center" style="padding:20px">
        <el-select v-model="attrId" placeholder="请选择" style="width:130px">
            <el-option v-for="(item,idx) in catAttrs" :key="idx" :label="item.name" :value="item.id"></el-option>
        </el-select>
        <div @click="addSpec()" class="add"><span>+</span>添加规格</div>
        <el-popover style="margin-left:20px"
          placement="top-start"
          width="400"
          trigger="hover"
          content="未找到您需要的属性规格，请联系客服：18979787390 ">
          <i class="add-icon el-icon-warning" slot="reference"></i>
        </el-popover>
      </div>
      <div>
        <el-button type="primary" @click="reset">重置</el-button>
        <el-button type="primary" @click="checkAlert">编辑销售属性表</el-button>
      </div>
    </el-form>

    <el-dialog width="650px" :title="popTitle" :visible.sync="popVisible" :destroy-on-close="true">
        <div v-if="popTitle=='温馨提醒'" class="alert">
          <div class="alert-text">修改规格会清空当前商品SKU数据，需要清空还是新创建商品？</div>
          <div style="width:60%;padding:30px 0;margin:0 auto;" class="flex flex-justify-around">
            <el-button @click="add" size="small" type="primary">确认清空</el-button>
            <el-button @click="goto('/factory/zysp/submit')" size="small" type="primary">创建新商品</el-button>
          </div>
        </div>
        <EditAttr v-else :itemId="itemId" :popTitle="popTitle" @hide="popVisible=false" @onSuccess="onSuccess"></EditAttr>
    </el-dialog>

  </div>
</template>

<script>
import cloneDeep from 'lodash/cloneDeep';
import { catAttrValueList } from "@/service/item";
import EditAttr from './EditAttr.vue';
export default {
  components: {
      EditAttr,
  },
  props: ["selected", "catAttrs","materials","colors"],
  data() {
    return {
      popTitle: null,
      popVisible: false,
      ruleForm: {
        material: null,
        color: null,
        attrs: []
      },
      rules: {
        material: [
          { required: true, message: "请至少选择一个材质", trigger: "blur" }
        ],
        color: [
          { required: true, message: "请至少选择一个颜色", trigger: "blur" }
        ],
        attr: [
          {
            required: true,
            validator: (rule, value, callback) => {
              if (value && value.length > 0) {
                callback();
              } else {
                let _idx = rule.field.split(".")[1];
                let _name = this.ruleForm.attrs[_idx].name;
                callback(new Error(`${_name} 至少选择一项!`));
              }
            },
            trigger: "blur"
          }
        ]
      },
      attrId:null, // 类目属性id
      attrIndex:null, // 类目属性Index
      itemId:null, // 传给自定义属性值的ID
    };
  },
  watch: {},
  computed: {},
  created() {
    // console.log(this.ruleForm.attrs);
  },
  methods: {
    // type: 1、材质，2、颜色，3、类目
    edit(type,item,idx) {
        if (type == 1) {
            this.popTitle = "材质";
        } else if (type == 2) {
            this.popTitle = "颜色";
        } else if (type == 3) {
            this.itemId = item.id;
            this.attrIndex = idx;
            this.popTitle = "类目";
        }
        this.popVisible = true;
    },
    async onSuccess() {
      this.$emit('onSuccess');
      await this.updateSpec();
    },
    async addSpec() {
      if (this.ruleForm.attrs && this.ruleForm.attrs.length>=1 && this.ruleForm.attrs[0].id == this.attrId) {
        return this.$message.error("不能添加重复的规格属性");
      }
      if (this.ruleForm.attrs && this.ruleForm.attrs.length>=2) {
        return this.$message.error("最多只能添加两个");
      }
      let obj = this.catAttrs.find((e)=> {
        return e.id == this.attrId;
      })
      let catAttrValList = await catAttrValueList(this.attrId,{hasCommon:true});
      if (catAttrValList) {
        this.ruleForm.attrs.push({
          id: obj.id,
          name: obj.name,
          items: catAttrValList,
          value: [],
        });
      }
      console.log(this.ruleForm.attrs);
    },
    async updateSpec() {
      let catAttrValList = await catAttrValueList(this.itemId,{hasCommon:true});
      this.ruleForm.attrs[this.attrIndex].items = catAttrValList;
    },
    del(idx) {
      this.$confirm("确认删除？", "温馨提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        this.ruleForm.attrs.splice(idx,1);
        this.$message.success("删除成功");
      });
    },
    validForm() {
      return new Promise((resolve, reject) => {
        this.$refs.ruleForm.validate((valid, obj) => {
          if (valid) {
            resolve(true);
          } else {
            // console.log(obj);
            return reject(new Error(obj[Object.keys(obj)[0]][0].message));
          }
        });
      });
    },
    reset(){
      this.$refs['ruleForm'].resetFields();
    },
    add(){
      let values = cloneDeep(this.ruleForm);
      if(values.attrs && values.attrs.length>0){
          for(let attr of values.attrs){
              delete attr.items;
          }
      }
      // console.log("values",values);
      this.$emit("onAdd", values);
      this.hide();
    },
    goto(path){
      this.$router.push(path)
    },
    checkAlert() {
      console.log(this.$emit('check'));
      this.validForm().then(()=>{
        if (this.$parent.newSkus && this.$parent.newSkus.length>0) {
          this.popTitle = "温馨提醒";
          this.popVisible = true;
        } else {
          this.add();
        }
      }).catch(err => {
        console.log(err);
      });
    },
    hide() {
      this.popVisible = false;
    },
  }
};
</script>
<style scoped>
.block-bg {
    padding: 16px 0;
    background: #FAFAFA;
    margin-bottom: 10px;
}
.add {
  width: 130px;
  padding: 0 20px;
  font-size: 16px;
  color: #5074EE;
  line-height: 24px;
  cursor: pointer;
}
.add span:first-child {
  font-size: 22px;
  position: relative;
  top: 1px;
  margin-right: 2px;
}
.add-icon {
  font-size: 16px;
  color: #FAAD14;
  cursor: pointer;
}
.alert .alert-text {
  padding: 30px 0;
  text-align: center;
  font-size: 15px;
}
</style>