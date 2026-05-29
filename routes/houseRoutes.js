const express = require("express");
const {
  getAllHouse,
  getHouse,
  postHouse,
  deleteHouse,
  updateHouse,
  addComments,
  addLikes,
} = require("../controller/houseController");
const router = express.Router();
const { requireAuth } = require("../middleware/validation");

router.get("/", getAllHouse);
router.get("/:id", getHouse);
router.post("/:id/comments", requireAuth, addComments);
router.post("/:id/like", requireAuth, addLikes);
router.post("/", requireAuth, postHouse);
router.delete("/:id", requireAuth, deleteHouse);
router.put("/:id", requireAuth, updateHouse);

module.exports = router;
