import neostandard from 'neostandard'

export default [
  { ignores: ['.public/**'] },
  ...neostandard(),
  {
    rules: {
      curly: ['error', 'all']
    }
  }
]
