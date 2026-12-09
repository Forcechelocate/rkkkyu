// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const path = require("node:path");
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);
config.watchFolders = [path.resolve(__dirname, "../polyagent-sync")];
module.exports = config;
