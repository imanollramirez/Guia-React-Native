import { Schema, model } from "mongoose";

const brandsSchema = new Schema(
{
    name: {
      type: String,
      require: true,
    },

    year: {
      type: Number,
    },

    slogan: {
      type: String,
      require: true,
      min: 0,
    },

    image: {
      type: String,
      require: true,
    },
    imagePublicID: {
      type: String,
      require: true,
    }
},
{
    timestamps: true,
    strict: false,
  }
);

export default model("brands", brandsSchema);