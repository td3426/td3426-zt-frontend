<template>
    <div>
        <el-form label-width="100px" class="login-form">
            <el-form-item label="选择已有商品分类">
                <el-select @change="onChange()" v-model="setIndex"  placeholder="请选择商品分类">
                    <el-option v-for="(item,idx) in series" :key="idx" :label="item.name" :value="idx">
                    </el-option>
                </el-select>
            </el-form-item>
            <el-form-item v-if="setIndex !== '' && photos.length > 0" label="商品分类主图">
                <div style="padding-top:12px;">
                    <UploadImgs v-if="showImgs" v-model="photos"></UploadImgs>
                </div>
            </el-form-item>
            <div v-if="setIndex !== '' && photos.length === 0" style="color:#606266;margin-left: 100px;">暂无套现主图</div>
            <div class="flex flex-justify-around" style="padding-top:30px;">
                <div><el-button @click="hide()" style="width: 80px;" type="primary" plain>取消</el-button></div>
                <div><el-button @click="submit()" style="width: 80px;" type="primary">确定</el-button></div>
            </div>
        </el-form>
    </div>
</template>
<script>
    import _ from 'lodash';
    import { getSets,addSet,updateSet } from '@/service/item';
    import UploadImgs from '@/components/upload/UploadImgs.vue';
    export default {
        components: {
            UploadImgs
        },
        props: ['type'],
        data() {
            return {
                photos:[],
                setIndex:"",
                series:[],
                showImgs:false,
            }
        },
        created() {
            this.txgl_list();
        },
        mounted() {},
        methods: {
            txgl_list() {
                console.log('listTxgl');
                getSets({price_type:this.type}).then(rst => {
                    this.series = rst;
                    console.log(this.series);
                }).catch(err => {
                    console.log(err);
                    this.$message.error(err.message);
                });
            },
            onChange() {
                if (this.setIndex>=0) {
                    this.showImgs = true;
                }
                this.photos = this.series[this.setIndex].photos;
            },
            submit:_.debounce(function(){
                let obj = {
                    set_no:this.series[this.setIndex].set_no,
                    name:this.series[this.setIndex].name,
                    price_type:1,
                    photos:this.photos,
                }
                updateSet(obj).then(rst => {
                    this.$emit('hide',this.series[this.setIndex]);
                    this.$message.success("修改成功");
                }).catch(err => {
                    this.$message.error(err.message);
                });
            },1000),
            hide() {
                this.$emit('hide');
            },
        }
    }
</script>
<style scoped>
    .list>div {
        padding: 5px 0;
    }
    
</style>