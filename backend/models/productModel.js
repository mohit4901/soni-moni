import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: Array, required: true },

  category: {
    type: String,
    required: true,
    enum: [
      "Office Wear",
      "Daily Wear",
      "Festival Wear",
      "Bridal Wear",
      "Suit",
      "Kurti"
    ]
  },

  subCategory: {
    type: String,
    enum: [
      "Burberry",
      "Cotton",
      "Organza",
      "Silk",
      "Georgette",
      "Linen",
       "Twill",
      "All"
    ],
    default: ""
  },

  sizes: {
    type: Array,
    default: []
  },

  colour: {
    type: String,
    default: ""
  },
  colours: {
    type: Array,
    default: []
  },

  bestseller: { type: Boolean, default: false },
  date: { type: Number, required: true }
});

const productModel =
  mongoose.models.product || mongoose.model("product", productSchema);

export default productModel;
