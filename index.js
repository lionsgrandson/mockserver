const express = require('express')
const app = express()
const fs = require('fs')
var returnJson
fs.readFile('fakeuser.json', 'utf8', function (err, data) {
  if (err) throw err
  returnJson = JSON.parse(data)
})
app.use(express.json())

// Example mocked endpoints
app.get('/demo', (req, res) => {
  res.send(returnJson)
})

app.listen(8080, () => console.log('Mock API running on :8080'))
