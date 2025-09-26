const express = require("express");
const router = express.Router();

const itemController = require("../controller/itemController");

router.post("/", itemController.addItemData);
router.get("/", itemController.getItemsData);
router.get("/:id", itemController.getItemDataById);
router.put("/:id", itemController.updateQuantity);
module.exports = router;
