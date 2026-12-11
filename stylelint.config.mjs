const config = {
  extends: ['systomic/configs/stylelint.mjs'],
  overrides: [{ files: ['**/*.astro'], customSyntax: 'postcss-html' }],
};

export default config;
