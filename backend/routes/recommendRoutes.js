const router = require("express").Router();
const { recommend } = require("../controllers/recommendController");

router.get("/", recommend);

module.exports = router;
