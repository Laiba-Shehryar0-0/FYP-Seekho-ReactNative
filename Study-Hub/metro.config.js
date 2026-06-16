const path = require('path');
const { getDefaultConfig } = require('metro-config');

const adminPanelRoot = path.resolve(__dirname, '../Admin-Panel');

module.exports = (async () => {
  const {
    resolver: { sourceExts, assetExts },
  } = await getDefaultConfig();
  return {
    watchFolders: [adminPanelRoot],
    transformer: {
      babelTransformerPath: require.resolve('react-native-svg-transformer'),
    },
    resolver: {
      assetExts: assetExts.filter(ext => ext !== 'svg'),
      sourceExts: [...sourceExts, 'svg'],
      nodeModulesPaths: [
        path.resolve(__dirname, 'node_modules'),
      ],
    },
  };
})();
