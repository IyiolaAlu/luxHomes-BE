const mongoose = require("mongoose");

const houseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    address: { type: String, required: true },
    location: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    price: {type: Number},
    bedrooms: {type: Number},
    bathrooms: {type: Number},
    area: {type: Number},
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    comments: [{
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
      },
      content: {
        type: String,
        required: true
      }
    }],

    likes:  [{
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      }
    }],

    likeCount: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true },
);

houseSchema.pre('save', function () {
  this.likeCount = this.likes.length
})

module.exports = mongoose.model("House", houseSchema);
