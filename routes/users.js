var express = require('express');
var router = express.Router();
const userController = require('../Controllers/user.controller')

/* GET users listing. */
router.get("/", function (req, res, next) {
  res.send("respond with a resource");
});
router.post('/add',userController.store)


module.exports = router;
