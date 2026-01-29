<template>
  <div class="zt-page-content">
    <div class="zt-block" style="height: calc(100% - 95px);overflow: hidden">
      <div class="list" style="height:100%;overflow: auto">
        <el-table :data="list" style="width: 100%">
          <el-table-column prop="title" label="标题">
            <template slot-scope="scope">
              <div class="box font14-grey">{{scope.row.title}}</div>
            </template>
          </el-table-column>
          <el-table-column prop="type" label="需求种类">
            <template slot-scope="scope">
              <div class="box font14-grey1">
                <div v-if="scope.row.type && scope.row.type=='peitao'">加工需求</div>
                <div v-if="scope.row.type && scope.row.type=='gaikuang'">设计需求</div>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="createdAt" label="类目">
            <template slot-scope="scope">
              <div
                class="box font14-grey1"
                v-if="scope.row[scope.row.type] && scope.row[scope.row.type].cat"
              >{{scope.row[scope.row.type].cat.name}}</div>
            </template>
          </el-table-column>
          <el-table-column prop="createdAt" min-width="340px" max-width="450px" label="需求信息">
            <template slot-scope="scope">
              <div class="box price font14-grey1">
                <div
                  v-if="scope.row[scope.row.type] && scope.row[scope.row.type].prices.length>0"
                  style="text-align:left;margin-bottom:10px;"
                  class="flex"
                >
                  <div>出价预算</div>
                  <div>
                    <span v-if="scope.row[scope.row.type].prices[0]">￥{{scope.row[scope.row.type].prices[0] | priceFilt}}</span>
                    <span v-if="scope.row[scope.row.type].prices[1]">~{{scope.row[scope.row.type].prices[1] | priceFilt}}</span>
                  </div>
                </div>
                <div
                  v-if="scope.row[scope.row.type] && scope.row[scope.row.type].giveDate"
                  style="text-align:left;margin-bottom:10px;"
                  class="flex"
                >
                  <div>递交时间</div>
                  <div>{{scope.row[scope.row.type].giveDate | moment("YYYY/MM/DD")}}</div>
                </div>
                <div style="text-align:left;" class="flex">
                  <div style="color:#B3B3B3;">
                    <div v-if="scope.row.type=='peitao'">需求量</div>
                    <div v-if="scope.row.type=='gaikuang'">递交内容</div>
                  </div>
                  <div>
                    <div
                      v-if="scope.row.type=='peitao' && scope.row[scope.row.type] && scope.row[scope.row.type].count"
                    >
                      {{scope.row[scope.row.type].count}}
                      <span class="font14-grey1">
                        个
                        <span
                          v-if="scope.row[scope.row.type] && scope.row[scope.row.type].type==2"
                        >/月</span>
                      </span>
                    </div>
                    <div
                      v-if="scope.row.type=='gaikuang' && scope.row[scope.row.type] && scope.row[scope.row.type].fileTypes.length>0"
                    >
                      <span
                        style="display:inline-block;margin-right:10px;"
                        v-for="(item1,idx1) in scope.row[scope.row.type].fileTypes"
                        :key="idx1"
                      >
                        <span v-if="item1=='3d'">3d渲染图</span>
                        <span v-if="item1=='material'">电商素材</span>
                        <span v-if="item1=='size'">尺寸图</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="createdAt" min-width="200px" max-width="450px" label="应答信息">
            <template slot-scope="scope">
              <div class="box price font14-grey1">
                <div
                  v-if="scope.row[scope.row.type] && scope.row[scope.row.type].offers.length>0"
                  style="text-align:left;margin-bottom:10px;"
                  class="flex"
                >
                  <div>出价预算</div>
                  <div>￥{{scope.row[scope.row.type].offers[0].price | priceFilt}}</div>
                </div>
                <div
                  v-if="scope.row[scope.row.type] && scope.row[scope.row.type].offers.length>0"
                  style="text-align:left;margin-bottom:10px;"
                  class="flex"
                >
                  <div>交货时间</div>
                  <div>{{scope.row[scope.row.type].offers[0].giveDate | moment("YYYY/MM/DD")}}</div>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="factory_addr" width="150px" label="操作">
            <template slot-scope="scope">
              <div class="box">
                <div
                  v-if="scope.row[scope.row.type] && scope.row[scope.row.type].offers && scope.row[scope.row.type].offers.length>0"
                >
                  <span style="margin-right:10px;">
                    <el-button @click="goto('/desgin/joinWant/pipe/'+scope.row.id)" type="text">已应答</el-button>
                  </span>
                  <span>{{scope.row[scope.row.type].offers[0].createdAt | moment("MM-DD")}}</span>
                </div>
                <div v-else>
                  <el-button @click="goto('/desgin/joinWant/pipe/'+scope.row.id)" type="text">查看详情</el-button>
                </div>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>

    <div style="padding:7px">
      <el-pagination
        background
        layout="prev, pager, next"
        :current-page.sync="queryOpt.page.pageNumber"
        :page-size="queryOpt.page.pageCount"
        :total="total"
      ></el-pagination>
    </div>
  </div>
</template>
<script>
import _ from "lodash";
import { IMG_URL_PRE } from "@/config";
import { getRequirePlistList } from "@/service/want";
export default {
  components: {},
  data() {
    return {
      queryOpt: {
        where: {
          ids: null,
          key: null,
          types: ["gaikuang"],
          compIds: null,
          offer: {
            compIds: null
          }
        },
        page: {
          pageNumber: 1,
          pageCount: 10
        }
      },
      total: 0,
      list: []
    };
  },
  watch: {
    queryOpt: {
      handler() {
        this.debounceRefreshItems();
      },
      deep: true
    }
  },
  created() {
    // this.comp_id = this.$store.state.loginUser.comp.id;
    // this.queryOpt.where.offer.compIds = [this.comp_id];
    this.debounceRefreshItems = _.debounce(this.refreshItems, 500);
    this.refreshItems();
  },
  mounted() {},
  methods: {
    goto(link) {
      this.$router.push(link);
    },
    refreshItems() {
      console.log("refreshItems");
      getRequirePlistList(this.queryOpt)
        .then(rst => {
          if (rst.rows && rst.rows.length > 0) {
            this.total = rst.count;
            this.list = rst.rows;
          } else {
            this.total = 0;
            this.list = [];
          }
          console.log(this.list);
        })
        .catch(err => {
          console.log(err);
        });
    }
  }
};
</script>
<style scoped src="../style.css"></style>
<style scoped>
.list > .list-item {
  padding: 10px;
  background: #fff;
  margin-bottom: 10px;
  box-shadow: 0px 2px 4px 0px rgba(209, 217, 226, 1);
}
.list > .list-item:last-child {
  margin-bottom: 0;
}
.list > .list-item > div {
  min-width: 180px;
  min-height: 120px;
  padding: 0 40px;
  border-right: 1px solid #e6e6e6;
}
.list > .list-item > div:first-child {
  padding-left: 0;
}
.list > .list-item > div:last-child {
  border-right: none;
}
.bg_img {
  width: 120px;
  height: 120px;
}
.list > .list-item .list-item-tr > div:last-child {
  font-size: 18px;
  color: #3b3b3b;
  line-height: 25px;
  margin-top: 10px;
}
.list >>> .el-table td .cell {
  border-right: 1px solid #ebeef5;
}
.box {
  height: 105px;
}
.price > div {
  /* padding: 0 10px; */
}
.price > div > div:nth-child(1) {
  display: inline-block;
  vertical-align: top;
  width: 48px;
  text-align: right;
  font-size: 12px;
  color: #b3b3b3;
  margin-right: 10px;
  line-height: 25px;
}
.price > div > div:nth-child(2) {
  font-size: 18px;
  font-weight: bold;
  color: #3b3b3b;
  line-height: 25px;
}
</style>