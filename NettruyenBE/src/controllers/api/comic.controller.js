const comicService = require("@/services/comic.service");

exports.getHomeComics = async (req, res) => {
  const comics = await comicService.getHomeComics();
  return res.success(200, comics);
};

exports.getAllComics = async (req, res) => {
  const { limit = 10, page = 1 } = req.query;
  const pageNum = isNaN(+page) ? 1 : +page;
  const limitNum = isNaN(+limit) ? 10 : +limit;
  const data = await comicService.getAllComics(pageNum, limitNum);
  return res.success(200, data);
};

exports.getFeaturedComics = async (req, res) => {
  const { limit = 10, page = 1 } = req.query;
  const pageNum = isNaN(+page) ? 1 : +page;
  const limitNum = isNaN(+limit) ? 10 : +limit;
  const data = await comicService.getFeaturedComics(pageNum, limitNum);
  return res.success(200, data);
};

exports.getLatestComics = async (req, res) => {
  const { limit = 10, page = 1 } = req.query;
  const pageNum = isNaN(+page) ? 1 : +page;
  const limitNum = isNaN(+limit) ? 10 : +limit;
  const data = await comicService.getLatestComics(pageNum, limitNum);
  return res.success(200, data);
};
