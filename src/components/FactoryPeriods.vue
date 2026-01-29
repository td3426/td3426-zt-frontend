<template>
    <div class="table" style="text-align: center;">
        <div class="flex" style="font-weight: bold;">
            <div class="flex-1">交期</div>
            <div class="flex-1">数量</div>
            <div class="flex-1">单价</div>
        </div>
        <div v-for="(row,_index) in periods" :key="_index" class="flex">
            <div class="flex-1">{{row.period}}</div>
            <div class="flex-1">{{row.count}}</div>
            <div class="flex-1">{{row.price}}</div>
        </div>
    </div>
</template>

<script>
    export default {
        props: {
            periods: Array
        },
        data() {
            return {

            }
        },
        watch: {
        },
        computed: {
        },
        created: function () {

        },
        methods: {

        }
    }
</script>
<style scoped>
    .table {
        background: #eee;
    }

    .table>div>div {
        padding: 10px;
    }
</style>