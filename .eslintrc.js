module.exports = {
  root: true,
  env: {
    node: true
  },
  extends: [
    'plugin:vue/essential',
    '@vue/standard'
  ],
  parserOptions: {
    parser: '@babel/eslint-parser'
  },
  rules: {
    'no-useless-escape': 0,
    'standard/no-callback-literal': 'off',
    'handle-callback-err': 'off',
    'generator-star-spacing': 'off',
    indent: 0,
    'no-tabs': 'off',
    semi: 0,
    quotes: [
      'error',
      'single',
      {
        allowTemplateLiterals: true,
        avoidEscape: true
      }
    ],
    'space-before-function-paren': 'off',
    'no-unused-vars': [
      0,
      {
        vars: 'all',
        args: 'none'
      }
    ],
    eqeqeq: 'off',
    camelcase: 'off',
    'eol-last': 'off'
  }
}
