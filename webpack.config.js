const HtmlWebpackPlugin = require("html-webpack-plugin");
const CopyPlugin = require("copy-webpack-plugin");
const path = require('path');
const fs = require("fs");
const appDirectory = fs.realpathSync(process.cwd());

module.exports = {

    entry: path.resolve(appDirectory, "src/index.js"),

    output: {
        filename: 'js/bundleName.js',
        clean : true
    },

    mode : 'development',

    devServer: {
        host: "0.0.0.0",
        port: 8080, //port that we're using for local host (localhost:8080)
        static: path.resolve(appDirectory, "public"), //tells webpack to serve from the public folder
        hot: true,
        devMiddleware: {
          publicPath: "/",
        },
      },
      optimization: {
        usedExports: true,
      },

    module: {
        rules: [
          {
            test: [ /\.vert$/, /\.frag$/ ],
            use: 'raw-loader'
          }
        ]
    },

    plugins: [
        new HtmlWebpackPlugin({
            inject: true,
            template: path.resolve(appDirectory, "public/index.html"),
          }),
      
          new CopyPlugin({
            patterns: [{ from: "src/assets", to: "assets" }],
          }),
    ]

};
