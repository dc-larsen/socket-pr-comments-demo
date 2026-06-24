const express = require('express')

const app = express()
const port = process.env.PORT || 3000

app.get('/', (req, res) => {
  res.json({ ok: true, message: 'socket-pr-comments-demo is running' })
})

app.listen(port, () => {
  console.log(`Listening on http://localhost:${port}`)
})
