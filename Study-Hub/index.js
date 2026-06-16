/**
 * @format
 */

// Restore ViewPropTypes removed in RN 0.72 — fixes third-party package warnings
const RN = require('react-native');
if (!RN.ViewPropTypes) {
  RN.ViewPropTypes = require('deprecated-react-native-prop-types').ViewPropTypes;
}

import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './app.json';
import firebase from './firebase'; // Import your Firebase initialization


AppRegistry.registerComponent(appName, () => App);
