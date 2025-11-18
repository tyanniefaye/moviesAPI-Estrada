const Movie = require("../models/Movie");

module.exports.addMovie = (req, res) => {

    const newMovie = new Movie({
        title: req.body.title,
        director: req.body.director,
        year: req.body.year,
        description: req.body.description,
        genre: req.body.genre,
        comments: req.body.comments || []   
    });

    newMovie.save()
        .then(savedMovie => res.status(201).send(savedMovie))
        .catch(err => {
            console.error("Error in saving the movie: ", err);
            return res.status(500).send({ error: "Failed to save the movie" });
        });

};


module.exports.getMovies = (req, res) => {
       Movie.find({}) 
        .then(movies => {
            if (movies.length === 0) {
                return res.status(200).send({ message: "No movies found in database" });
            } else {
                console.log("SUCCESS! Found all movies (Filter Bypassed)");
                return res.status(200).send({ movies }); // Shows all movies in Postman
            }
        })
        .catch(err => {
            console.error("Error finding movies:", err);
            return res.status(500).send({ error: "Error finding movies" });
        });
};

module.exports.getMovieById = (req, res) => {

    Movie.findById(req.params.id)
        .then(foundMovie => {

            if (!foundMovie) {
                return res.status(404).send({ error: "Movie not found" });
            }

            // Return EXACT structure like Postman screenshot
            return res.status(200).send(foundMovie);

        })
        .catch(err => {
            console.error("Error in fetching movie:", err);
            return res.status(500).send({ error: "Failed to fetch movie" });
        });

};

module.exports.updateMovie = (req, res) => {
    let movieUpdates = {
        title: req.body.title,
        director: req.body.director,
        year: req.body.year,
        description: req.body.description,
        genre: req.body.genre,
        comments: req.body.comments || []
    };

    return Movie.findByIdAndUpdate(req.params.id, movieUpdates, { new: true })
        .then(updatedMovie => {
            if (!updatedMovie) {
                return res.status(404).send({ error: 'Movie not found' });
            }

            return res.status(200).send({
                message: 'Movie updated successfully',
                updatedMovie: updatedMovie
            });
        })
        .catch(err => {
            console.error("Error in updating a Movie: ", err);
            return res.status(500).send({ error: 'Error in updating a Movie.' });
        });
};


module.exports.deleteMovie = (req, res) => {
    return Movie.deleteOne({ _id: req.params.id })
    .then(deletedResult => {
        if (deletedResult.deletedCount === 0) {
            return res.status(404).send({ error: 'Movie not found' });
        }

        return res.status(200).send({
            message: 'Movie deleted successfully'
        });
    })
    .catch(err => {
        console.error("Error in deleting a Movie: ", err);
        return res.status(500).send({ error: 'Error in deleting a Movie.' });
    });
};



module.exports.addComment = (req, res) => {
    let commentUserId;

  
    /*try {
        commentUserId = new mongoose.Types.ObjectId(req.body.userId);
    } catch (e) {
     
        console.error("Invalid userId sent for comment:", req.body.userId);
        return res.status(400).send({ error: 'Invalid user ID format in request body.' });
    }*/

    const newComment = {
        userId: req.user.id, 
        comment: req.body.comment
    };
    return Movie.findByIdAndUpdate(
        req.params.movieId,
        { $push: { comments: newComment } },
        { new: true }
    )
    .then(updatedMovie => {
        if (!updatedMovie) {
            return res.status(404).send({ error: 'Movie not found' });
        }

        return res.status(200).send({
            message: 'comment added successfully',
            updatedMovie: updatedMovie
        });
    })
    .catch(err => {
        console.error("Error in adding comment to movie: ", err);
        return res.status(500).send({ error: 'Error in adding comment.' });
    });
};


module.exports.getComments = (req, res) => {
    return Movie.findById(req.params.movieId)
        .select('comments')
        .then(movie => {
            if (!movie) {
                return res.status(404).send({ error: 'Movie not found' });
            }

            return res.status(200).send({
                comments: movie.comments
            });
        })
        .catch(err => {
            console.error("Error in fetching comments: ", err);
            return res.status(500).send({ error: 'Error in fetching comments.' });
        });
};