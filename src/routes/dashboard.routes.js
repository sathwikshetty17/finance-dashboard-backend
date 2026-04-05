const router = require("express").Router();

const { getSummary } = require("../controllers/dashboard.controller");
const { authenticate } = require("../middleware/auth.middleware");

router.get("/", authenticate, getSummary);

module.exports = router;