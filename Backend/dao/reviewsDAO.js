import mongodb from "mongodb";

const ObjectID = mongodb.ObjectId
let reviews

export default class ReviewsDAO {
  static async injectDB(conn) {
    if (reviews) {
      return
    }
    try {
      reviews = await conn.db("reviews").collection("reviews")
    } catch (e) {
      console.log(`Unable to establish collection handles in userDAO: ${e}`)
    }
  }

  static async addReview(movieId, user, review) {
    try {
      const reviewDoc = {
        movieId: movieId,
        user: user,
        review: review,
      }
      return await reviews.insertOne(reviewDoc)
    } catch (e) {
      console.error(`Unable to post reviews ${e}`)
      return {error: e}
    }
  }

  static async getReview(reviewId) {
    try {
      return await reviews.findOne({_id: new ObjectID(reviewId)})  // ✅ added new
    } catch (e) {
      console.error(`Unable to get reviews ${e}`)
      return {error: e}
    }
  }

  static async updateReview(reviewId, user, review) {
    try {
      const updateResponse = await reviews.updateOne(
        {_id: new ObjectID(reviewId)},                             // ✅ added new
        {$set: {user: user, review: review}}
      )
      return updateResponse
    } catch (e) {
      console.error(`Unable to update review ${e}`)
      return {error: e}
    }
  }

  static async deleteReview(reviewId) {
    try {
      const deleteResponse = await reviews.deleteOne({
        _id: new ObjectID(reviewId)
      })
      return deleteResponse
    } catch (e) {
      console.error(`Unable to delete review ${e}`)
      return {error: e}
    }
  }

  static async getReviewsByMovieId(movieID) {
    try {
      const cursor = await reviews.find({movieId: parseInt(movieID)})
      return cursor.toArray()
    } catch (e) {
      console.error(`Unable to get reviews ${e}`)
      return {error: e}
    }
  }
}