const HtmlWebpackPlugin = require("html-webpack-plugin");
const CopyPlugin = require("copy-webpack-plugin");
const path = require('path');
const fs = require("fs");
const appDirectory = fs.realpathSync(process.cwd());

module.exports = {

    entry: path.resolve(appDirectory, "src/game.ts"),

    output: {
        filename: 'js/phaserBundle.js',
        clean : true
    },

    resolve: {
      extensions: [".tsx", ".ts", ".js"],
      fallback: {
        fs: false,
        path: false, // ammo.js seems to also use path
      },
    },
      optimization: {
        usedExports: true,
      },

    module: {
        rules: [
          {
            test: /\.tsx?$/,
            use: "ts-loader",
            exclude: /node_modules/,
          },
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
