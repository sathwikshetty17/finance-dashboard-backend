const router = require("express").Router();
const { createRecord, getRecords } = require("../controllers/record.controller");
const { authenticate } = require("../middleware/auth.middleware");
const { authorize } = require("../middleware/role.middleware");

console.log("createRecord:", createRecord);
console.log("authenticate:", authenticate);
console.log("authorize:", authorize);
console.log("authorize result:", authorize("ADMIN"));

router.post("/", authenticate, authorize("ADMIN"), createRecord);
router.get("/", authenticate, getRecords);

module.exports = router;