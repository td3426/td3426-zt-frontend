<template>
  <div>
    <el-form :model="ruleForm" ref="ruleForm" :rules="rules" label-width="100px">
      <el-form-item label="材质" prop="material">
        <el-select v-model="ruleForm.material" multiple placeholder="请选择" style="width:400px">
          <el-option v-for="item in materials" :key="item.id" :label="item.name" :value="item.id"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="颜色" prop="color">
        <el-select v-model="ruleForm.color" multiple placeholder="请选择" style="width:400px">
          <el-option v-for="item in colors" :key="item.id" :label="item.name" :value="item.id"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item
        v-for="(attr, index) in ruleForm.attrs"
        :key="index"
        :prop="'attrs.' + index + '.value'"
        :rules="rules.attr"
        :label="attr.name"
      >
        <el-select v-model="attr.value" multiple placeholder="请选择" style="width:400px">
          <el-option v-for="item in attr.items" :key="item.id" :label="item.value" :value="item"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="reset">重置</el-button>
        <el-button type="primary" @click="add">添加</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import cloneDeep from 'lodash/cloneDeep';
export default {
  // model: {
  //   prop: "selected",
  //   event: "change"
  // },
  props: ["selected", "catAttrs","materials","colors"],
  data() {
    return {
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
      }
    };
  },
  watch: {},
  computed: {},
  created() {
    if (this.catAttrs && this.catAttrs.length > 0) {
      for (let attr of this.catAttrs) {
        this.ruleForm.attrs.push({
          id: attr.id,
          name: attr.name,
          items: attr.items,
          value: this.getSelectedAttrValue(attr.id)
        });
      }
    }
  },
  methods: {
    getSelectedAttrValue(attrId) {
      if (
        this.selected &&
        this.selected.cond &&
        this.selected.cond.length > 0
      ) {
        let attr = this.selected.cond.find(r => {
          return r.id == attrId;
        });
        if (attr) return attr.value;
      }
      return [];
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
        this.validForm().then(()=>{
          let values = cloneDeep(this.ruleForm);
          if(values.attrs && values.attrs.length>0){
              for(let attr of values.attrs){
                  delete attr.items;
              }
          }
          this.$emit("onAdd", values);
        }).catch(err => {
          console.log(err);
        });
        
    }
  }
};
</script>
<style scoped>
</style>