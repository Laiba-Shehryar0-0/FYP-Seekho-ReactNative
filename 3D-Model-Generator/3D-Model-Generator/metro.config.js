const path = require('path');
const { getDefaultConfig } = require('@expo/metro-config');

const defaultConfig = getDefaultConfig(__dirname);
defaultConfig.resolver.sourceExts.push('cjs');

// Metro SDK 50 cannot resolve packages that use "exports" + "type":"module" without a "main" fallback.
// These are all unused by this project but pulled in as transitive deps of @react-three/drei / three-stdlib.
const ESM_OVERRIDES = {
  '@mediapipe/tasks-vision': 'node_modules/@mediapipe/tasks-vision/vision_bundle.cjs',
  'potpack': 'node_modules/potpack/index.js',
  '@monogrid/gainmap-js': 'node_modules/@monogrid/gainmap-js/dist/decode.umd.cjs',
  'three-mesh-bvh': 'stubs/three-mesh-bvh.js',
};

defaultConfig.resolver.resolveRequest = (context, moduleName, platform) => {
  if (ESM_OVERRIDES[moduleName]) {
    return {
      type: 'sourceFile',
      filePath: path.resolve(__dirname, ESM_OVERRIDES[moduleName]),
    };
  }
  // Metro always picks the "react-native" field first, even for web.
  // @react-three/fiber's native entry uses expo-gl which doesn't work in a browser.
  // Force the web CJS build when bundling for web.
  if (platform === 'web' && moduleName === '@react-three/fiber') {
    return {
      type: 'sourceFile',
      filePath: path.resolve(__dirname, 'node_modules/@react-three/fiber/dist/react-three-fiber.cjs.js'),
    };
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = defaultConfig;
