const express = require('express')
const router = express.Router()

router.get('/', function(req, res)  {
  res.send('products route is working')
})

module.exports = router