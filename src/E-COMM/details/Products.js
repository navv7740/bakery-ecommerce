import strawberry1 from "./strawberry1.jpg";
import strawberry2 from "./strawberry2.jpg";
import black1 from "./black1.jpg";
import black2 from "./black2.jpg";
import fudge1 from "./fudge1.jpg";
import fudge2 from "./fudge2.jpg";
import red1 from "./red1.jpg";
import red2 from "./red2.jpg";
import choco1 from "./choco1.jpg";
import choco2 from "./choco2.jpg";
import choco3 from "./choco3.jpg";
import Peanut1 from "./Peanut1.jpg";
import Peanut2 from "./Peanut2.jpg";
import butter1 from "./butter1.jpg";
import butter2 from "./butter2.jpg";
import butter3 from "./butter3.jpg";
import sour1 from "./sour1.jpg";
import sour2 from "./sour2.jpg";
import wheat2 from "./wheat2.jpg";
import wheat1 from "./wheat1.jpg";
import bri1 from "./bri1.jpg";
import bri2 from "./bri2.jpg";
import bri3 from "./bri3.jpg";
import cc1 from "./cc1.jpg";
import cc2 from "./cc2.jpg";
import cc3 from "./cc3.jpg";
import van1 from "./van1.jpg";
import van2 from "./van2.jpg";
import straw1 from "./straw1.jpg";
import straw2 from "./straw2.jpg";
import straw3 from "./straw3.jpg";
import blue1 from "./blue1.jpg";
import blue2 from "./blue2.jpg";
import blue3 from "./blue3.jpg";
import mango1 from "./mango1.jpg";
import mango2 from "./mango2.jpg";
import lemon1 from "./lemon1.jpg";
import lemon2 from "./lemon2.jpg";
import oreo1 from "./oreo1.jpg";
import oreo2 from "./oreo2.jpg";
import oreo3 from "./oreo3.jpg";

const Products = [

  // ==================== CAKES ====================

  {
    id: 1,
    name: "Chocolate Fudge Cake",
    category: "cakes",
    description: "Rich Belgian chocolate layers.",
    price: 259,
    rating: 4.9,
    images: [
      fudge1,
      fudge2
    ]
  },

  {
    id: 2,
    name: "Red Velvet Cake",
    category: "cakes",
    description: "Classic cream cheese frosting.",
    price: 280,
    rating: 4.8,
    images: [
      red1,
      red2

    ]
  },

  {
    id: 3,
    name: "Black Forest Cake",
    category: "cakes",
    description: "Chocolate sponge with cherries.",
    price: 299,
    rating: 4.8,
    images: [
      black1,
      black2
  
    ]
  },

  {
    id: 4,
    name: "Strawberry Shortcake",
    category: "cakes",
    description: "Fresh strawberries & whipped cream.",
    price: 409,
    rating: 4.7,
    images: [
         strawberry1,
         strawberry2
    ]
  },

  // ==================== CHEESECAKES ====================

  {
    id: 5,
    name: "Blueberry Cheesecake",
    category: "cheesecakes",
    description: "Creamy cheesecake topped with blueberries.",
    price: 345,
    rating: 4.9,
    images: [
      blue1,
      blue2,
      blue3
    ]
  },

  {
    id: 6,
    name: "Lemon Cheesecake",
    category: "cheesecakes",
    description: "Sweetness with the sourness of lemon.",
    price: 329,
    rating: 4.9,
    images: [
      lemon1,
      lemon2
    ]
  },

  {
    id: 7,
    name: "Oreo Cheesecake",
    category: "cheesecakes",
    description: "Creamy cheesecake with Oreo chunks.",
    price: 329,
    rating: 4.8,
    images: [
      oreo1,
      oreo2,
      oreo3
    ]
  },

  {
    id: 8,
    name: "Mango Cheesecake",
    category: "cheesecakes",
    description: "Seasonal mango delight.",
    price: 347,
    rating: 4.8,
    images: [
      mango1,
      mango2

    ]
  },

  // ==================== COOKIES ====================

  {
    id: 9,
    name: "Chocolate Chip Cookies",
    category: "cookies",
    description: "Soft baked with chocolate chunks.",
    price: 249,
    rating: 4.9,
    images: [
      choco1,
      choco2,
      choco3
    ]
  },

  {
    id: 10,
    name: "Peanut Butter Cookies",
    category: "cookies",
    description: "Loaded with peanut butter and nuts.",
    price: 269,
    rating: 4.8,
    images: [
      Peanut1,
      Peanut2
    ]
  },

  {
    id: 11,
    name: "Butter Cookies",
    category: "cookies",
    description: "Classic melt-in-mouth cookies.",
    price: 199,
    rating: 4.7,
    images: [
      butter1,
      butter2,
      butter3
     ]
  },

 
  
  // ==================== BREAD ====================

  {
    id: 12,
    name: "Sourdough Bread",
    category: "bread",
    description: "Freshly baked artisan sourdough.",
    price: 299,
    rating: 4.8,
    images: [
     sour1,
     sour2
    ]
  },


  {
    id: 13,
    name: "Whole Wheat Bread",
    category: "bread",
    description: "Healthy everyday loaf.",
    price: 199,
    rating: 4.7,
    images: [
      wheat1,
      wheat2
    ]
  },

  {
    id: 14,
    name: "Brioche Bread",
    category: "bread",
    description: "Soft buttery French bread.",
    price: 349,
    rating: 4.9,
    images: [
     bri1,
     bri2,
     bri3
    ]
  },

  // ==================== CUPCAKES ====================

  {
    id: 15,
    name: "Chocolate Cupcake",
    category: "cupcakes",
    description: "Chocolate frosting & sprinkles.",
    price: 149,
    rating: 4.8,
    images: [
      cc1,
      cc2,
      cc3
    ]
  },

  {
    id: 16,
    name: "Vanilla Cupcake",
    category: "cupcakes",
    description: "Classic vanilla buttercream.",
    price: 139,
    rating: 4.7,
    images: [
      van1,
      van2
    ]
  },

  {
    id: 17,
    name: "Strawberry Cupcake",
    category: "cupcakes",
    description: "Fresh strawberry frosting.",
    price: 159,
    rating: 4.7,
    images: [
      straw1,
      straw2,
      straw3
    ]
  }

];

export default Products;



