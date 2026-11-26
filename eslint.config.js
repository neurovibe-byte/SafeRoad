// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    // node-утилиты (не код приложения): Buffer/__dirname — это ок
    ignores: ['dist/*', 'scripts/*', '.expo/*'],
  },
]);
