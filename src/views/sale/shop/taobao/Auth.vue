<template>
    <div v-if="url_">
        <iframe :src="url_" style="width:100%;min-height:600px;"  @load="onloadIframe"></iframe>
    </div>
</template>
<script>
    import { query } from '@/service/sale';
    export default {
        props:['url'],
        data() {
            return {
                url_:null
            }
        },
        created() {
            this.url_=this.url;
        },
        methods: {
            onloadIframe(iframe){
                console.log(iframe.target.src);
                console.log(iframe.path[0].contentWindow);
            }
        },
    }
</script>