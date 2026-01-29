// const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;
module.exports = {
    configureWebpack: {
        resolve: {
            alias: {
                // 'vue$': 'vue/dist/vue.esm.js'
            }
        },
        performance: { hints: false },
        plugins: [
            // new BundleAnalyzerPlugin()
        ]
    },
    devServer: {
        open: true,
        disableHostCheck: true,
        // proxy: {
        //     // '/api/front/upload_url': {
        //     //     target: 'http://demo.emergen.cn:4015'
        //     // },
        //     // '/dev/gov': {
        //     //     target: 'http://cdn.file.nk.emergen.cn'
        //     // }
        // }
    },
    css: {
        extract: { ignoreOrder: true },
    }
}
