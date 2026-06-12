export default {
  locales: ['en', 'fa'],
  output: 'public/locales/$LOCALE/translation.json',
  useKeysAsDefaultValue: true,
  lexers: {
    js: ['JavascriptLexer'],
    jsx: ['JsxLexer'],
    ts: ['JavascriptLexer'],
    tsx: ['JsxLexer'],
    default: ['JavascriptLexer'],
  },
  keySeparator: false,
  namespaceSeparator: false,
};
