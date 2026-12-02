module.exports = {
  extends: 'next',
  settings: {
    next: {
      rootDir: 'apps/next/'
    }
  },
  rules: {
    "import/no-default-export": "error",
  },
  root: true
}
