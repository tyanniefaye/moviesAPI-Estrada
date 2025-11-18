const express = require("express");
const movieController = require("../controllers/movie");
const {verify} = require("../auth");

const router = express.Router();

router.post("/addMovie", verify, movieController.addMovie);
router.get("/getMovies", verify, movieController.getMovies);
router.get("/getMovie/:id", verify, movieController.getMovieById);
router.patch("/updateMovie/:id", verify, movieController.updateMovie);
router.delete("/deleteMovie/:id", verify, movieController.deleteMovie);
router.patch("/addComment/:movieId", verify, movieController.addComment);
router.get("/getComments/:movieId", verify, movieController.getComments);



module.exports = router;