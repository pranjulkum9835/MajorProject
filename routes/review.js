const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const {validateReview, isLoggedIn, isReviewAuthor} = require("../middleware.js");
const reviewControler = require("../controllers/review.js");




//Review route for a listing
//POST
router.post("/", isLoggedIn, validateReview, wrapAsync(reviewControler.createReview));

//Delete route for a review
router.delete("/:reviewId", isLoggedIn, isReviewAuthor, wrapAsync(reviewControler.destroyReview));

module.exports = router;