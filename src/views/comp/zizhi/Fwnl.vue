<template>
    <div class="zt-block">
      <div class="zt-block-head">服务能力</div>
      <div class="zt-block-content">
        <div v-for="(ability,_index) of serviceAbility" :key="_index">
          <div>{{ability.name}}</div>
          <template v-if="ability.type==1 || ability.type==2">
            <div v-if="ability.options">
              <div v-for="(option,_aindex) of ability.options" :key="_aindex">{{option.v}}</div>
            </div>
          </template>
        </div>
      </div>
    </div>
</template>
<script>
    export default {
        components:{
            
        },
        props: ['fwnl'],
        data() {
            return {
                // ruleForm: {},
                // rules: {
                //     name: [{ required: true, message: '请输入总人数', trigger: 'blur' }],
                //     bg: [{ required: true, message: '请输入成立日期', trigger: 'blur' }],
                //     // intro: [{ required: true, message: '请输入项目描述', trigger: 'blur' }],
                //     // photo: [{ required: true, message: '请输入商品价格', trigger: 'blur' }],
                //     // url: [{ required: true, message: '请输入商品价格', trigger: 'blur' }],
                // }
            }
        },
        watch: {
            
        },
        async created() {
            
        },
        mounted() {
            // this.ruleForm = this.xz;
            // Object.assign(this.ruleForm,this.item);
            // console.log("111",this.ruleForm);
            // console.log(this.item);
        },
        methods: {
            // valid() {
            //     return new Promise((resolve, reject) => {
            //         this.$refs.ruleForm.validate((valid) => {
            //             if (valid) {
            //                 resolve(true);
            //             } else {
            //                 return reject();
            //             }
            //         });
            //     });
            // }
        }
    }
</script>
<style scoped>

</style>