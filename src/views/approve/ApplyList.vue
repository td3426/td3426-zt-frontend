<template>
  <el-row>列表</el-row>
</template>
<script>
import { designAllowanceList } from "@/service/factory";
export default {
  props: ["query"],
  watch: {
    query: {
      handler(val) {
        this.getList(val);
      },
      deep: true,
    },
  },
  data() {
    return {
      list: []
    }
  },
  methods: {
    getList(val) {
      this.list = [
        {
          
        }
      ]
      // designAllowanceList(val).then((rst) => {
      //   if (rst.rows && rst.rows.length) {
      //     this.list = rst.rows;
      //   }
      // }).catch(e => {
      //   this.$message.error(e.errorMsg);
      // });
    },
  },
};
</script>