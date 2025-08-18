const express = require("express");
const router = express.Router();
const comicController = require("@/controllers/api/comic.controller");

router.get("/", comicController.getHomeComics);
router.get("/all", comicController.getAllComics);
router.get("/featured", comicController.getFeaturedComics);
router.get("/latest", comicController.getLatestComics);

module.exports = router;
