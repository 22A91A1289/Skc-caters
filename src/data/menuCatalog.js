/*
 * Full dish lists, transcribed from the menu PDFs
 * (standard / traditional / economy menu — the same files linked from "View Full Menu").
 *
 * pick: how many the customer may choose from that section ("ANY TWO" → 2).
 * included: served with every booking of that package; shown, not chosen.
 * When the PDFs change, update this file to match.
 */

const S = (id, title, pick, items) => ({ id, title, pick, items });

const DAL = [
  "Tomato Pappu", "Mango Pappu", "Dosakaaya Pappu", "Paalakura Pappu", "Thotakura Pappu",
  "Mudda Pappu", "Mango Gangayayili Pappu", "Menthi Tomato Pappu", "Gongura Pappu",
  "Gongura Sanaga Pappu", "Dal Makhani",
];

const SOUTH_CURRY = [
  "Vankaaya Kaaram", "Vankaaya Allam Pacchi Mirchi Curry", "Gutthi Vankaaya Curry",
  "Vankaaya Aalu Curry", "Vankaaya Chikkudukaaya Curry", "Vankaaya Mulakkada Batani Curry",
  "Dondakaaya Karam", "Dondakaaya Karam With Coconut", "Donda Allam Pacchi Mirchi",
  "Donda Light Masala", "Aalu Upma Curry", "Aalu Tomato Curry", "Aalu Ulli Kaaram Curry",
  "Capsicum Karam", "Capsicum Aalu Curry", "Aratikaaya Upma Curry",
  "Beerakaaya Sanagapappu Curry", "Chikkudukaaya Curry", "Chikkudukaaya Tomato Curry",
  "Tomato Mulakkaaya Curry", "Tomato Gobi Curry", "Cabbage Coconut", "Beans Coconut",
  "Carrot Kobbari Curry",
];

const PICKLES = [
  "Mango Aavakaaya", "Dosakaaya Aavakaaya", "Gongura Chutney", "Tomato Pickle",
  "Pandu Mirchi", "Gobi Aavakaaya", "Nimmakaaya",
];

const CHUTNEYS = [
  "Coconut Chutney", "Dosakaaya Pachadi", "Beerakaaya Pachadi", "Chinthakaaya Pachadi",
  "Vankaaya Pachadi", "Dondakaaya Chutney", "Cabbage Chutney", "Mango Kobbari",
  "Chinthakaaya Kobbari",
];

const POWDERS = ["Kandhi Podi", "Putnaala Podi", "Karivepaaku Podi", "Coconut Podi"];

const LIQUIDS = ["Sambar", "Rasam", "Majjiga Pulusu", "Pacchi Pulusu", "Aviyal", "Ulava Chaaru"];

export const PACKAGE_MENUS = {
  standard: {
    sections: [
      S("welcome", "Welcome Drink", 1, [
        "Grape Juice", "Pineapple Juice", "Mango Juice", "Orange Juice", "Lemon Juice",
        "Strawberry Juice", "Badam Milk",
      ]),
      S("soup", "Soup", 1, ["Tomato Soup", "Sweetcorn Soup", "Veg Corn Soup"]),
      S("starter", "Starter", 1, ["Veg. Manchuria", "Gobi 65", "Aalu 65", "Spring Roll"]),
      S("sweets", "Sweets", 2, [
        "Poornam Burelu", "Polipoornam Burelu", "Bobbatlu", "Laddu", "Mothichur Laddu",
        "Madatha Khaja", "Badusha", "Kakinada Khaja", "Mysorepak", "Jilebi", "Jangir",
        "Gulabjamoon", "Angoor Jamoon", "Kalajamoon", "Kaju Burfee", "Khowa Burfee",
        "Coconut Burfee", "Kaddhu Halwa", "Kaddhu Kheer", "Fruit Kesari", "Gajar Halwa",
        "Carrot Halwa", "Double Ka Meetha", "Chekkara Pongali", "Annam Paayasam",
        "Semiya Paayasam", "Pan Peda", "Kaju Roll", "Ras Malai", "Kaju Kathli", "Cham Cham",
        "Basundi", "Kalakand", "Ajmer Kalakand", "Badam Kathli", "Kova Puri", "Tavva Sweet",
        "Qurbani Ka Meetha",
      ]),
      S("roti", "Roti", 1, ["Rumali Roti", "Butter Naan", "Plain Naan", "Puri", "Pulka"]),
      S("hot", "Hot Item", 1, [
        "Aratikaya Bajji", "Aalu Bajji", "Mirchi Bajji", "Masala Wada", "Palak Pakoda",
        "Tamalapaku Bajji", "Capsicum Bajji", "Cut Mirchi", "Dahi Wada",
      ]),
      S("rice", "Flavour Rice", 1, [
        "Biryani", "Fried Rice", "Dum Ka Biryani", "Pulihora", "Lemon Rice", "Mango Pulihora",
        "Coconut Rice", "Jeera Rice", "Pudina Rice", "Aalu Bath", "Wangi Bath", "Bisbella Bath",
        "Tomato Rice",
      ]),
      S("fry", "Fry", 1, [
        "Benda Fry", "Benda Pakoda", "Donda Fry", "Donda Pakoda", "Aalu Fry", "Aalu 65",
        "Aratikaya Fry", "Kandha Fry", "Vankaaya Pakoda",
      ]),
      S("dal", "Dal", 1, DAL),
      S("liquids", "Liquids", 2, LIQUIDS),
      S("north", "North Indian Dishes", 3, [
        "Aalu Mutter", "Aalu Paalak", "Aalu Masala", "Aalu Gobi", "Aalu Capsicum",
        "Aalu Butter Masala", "Bagaara Baigan", "Mixed Veg. Kurma", "Capsicum Masala",
        "Tomato Kaju Kurma", "Mirchi Ka Salan", "Veg. Kofta", "Chole Masala", "Chole Palak",
        "Paneer Butter Masala", "Paalak Paneer", "Paneer Rajma", "Paneer Baby Corn Masala",
        "Capsicum Paneer", "Rajma Paneer", "Phool Makhni", "Baby Corn Masala", "Baby Corn Gobi",
        "Mini Koftha", "Malai Koftha",
      ]),
      S("south", "South Indian Curry", 1, [...SOUTH_CURRY, "Navratan Curry"]),
      S("pickles", "Pickles", 2, PICKLES),
      S("chutneys", "Chutneys", 2, CHUTNEYS),
      S("powder", "Powder", 2, POWDERS),
    ],
    included: [
      "White Rice", "Ghee", "Papad", "Chips", "Curd", "Raitha",
      "Ice Cream (Vanilla / Butter Scotch / Strawberry) or Fruit Salad", "Pan", "Green Salad",
      "Mineral Water",
    ],
  },

  traditional: {
    sections: [
      S("sweets", "Sweets", 2, [
        "Satyanarayana Swamy Prasadam", "Poornam Burelu", "Polipoornam Burelu", "Bobbatlu",
        "Chakkara Pongali", "Semiya Payasam", "Annam Payasam", "Ravva Kesari", "Fruit Kesari",
        "Carrot Halwa", "Laddu", "Mothichur Laddu", "Madatha Khaja", "Badusha", "Kakinada Khaja",
        "Mysorepak", "Jilebi", "Jangir", "Gulabjamoon", "Kalajamoon",
      ]),
      S("hot", "Hot Item", 1, [
        "Aratikaya Bajji", "Aalu Bajji", "Mirchi Bajji", "Masala Wada", "Tamalapaku Bajji",
        "Dahi Wada",
      ]),
      S("rice", "Traditional Rice", 1, [
        "Pulihora", "Lemon Rice", "Mango Pulihora", "Coconut Rice", "Zeera Rice", "Aalu Bath",
        "Waangi Bath", "Bisbella Bath", "Pudeena Rice", "Tomato Rice",
      ]),
      S("dal", "Dal", 1, DAL),
      S("south", "Curry", 1, [
        ...SOUTH_CURRY.slice(0, 15), "Kanda Bachali", ...SOUTH_CURRY.slice(15), "Panasapottu Curry",
      ]),
      S("fry", "Fry", 1, [
        "Benda Fry", "Benda Pakoda", "Donda Fry", "Donda Pakoda", "Aalu Fry", "Aratikaya Fry",
        "Kandha Fry", "Vankaaya Pakoda",
      ]),
      S("liquids", "Liquid", 1, [
        "Sambar", "Rasam", "Mukkala Pulusu", "Majjiga Pulusu", "Pacchi Pulusu", "Aviyal",
        "Gongura Pulusu", "Thotakura Pulusu",
      ]),
      S("pickles", "Pickle", 1, [...PICKLES, "Menthi Baddhalu", "Mango Kobbari"]),
      S("chutneys", "Chutney", 1, [
        "Kobbari Chutney", "Kobbari Mango Chutney", "Dosakaaya Chutney", "Beerakaaya Chutney",
        "Chinthakaaya Chutney", "Chinthakaaya Kobbari Chutney", "Allam Chutney",
        "Vankaaya Pachadi", "Dondakaaya Chutney", "Cabbage Chutney", "Tomato Chutney",
        "Tomato Pudina Chutney",
      ]),
      S("powder", "Powder", 1, ["Kandhi Podi", "Karivepaaku Podi", "Putnaala Podi", "Coconut Podi"]),
    ],
    included: [
      "White Rice", "Papad", "Oori Mirchi", "Pan", "Curd", "Ghee",
      "Ice Cream (Vanilla) or Fruit Salad", "Mineral Water",
    ],
  },

  economic: {
    sections: [
      S("sweets", "Sweets", 2, [
        "Poornam Burelu", "Polipoornam Burelu", "Bobbatlu", "Laddu", "Mothichur Laddu",
        "Madatha Khaja", "Badusha", "Kakinada Khaja", "Mysorepak", "Jilebi", "Jangir",
        "Gulabjamoon", "Angoor Jamoon", "Kalajamoon", "Khowa Burfee", "Coconut Burfee",
        "Kaddhu Halwa", "Kaddhu Kheer", "Fruit Kesari", "Gajar Halwa", "Carrot Halwa",
        "Double Ka Meetha", "Chekkara Pongali", "Annam Paayasam", "Semiya Paayasam",
      ]),
      S("roti", "Roti", 1, ["Puri", "Pulka"]),
      S("hot", "Hot Item", 1, [
        "Aratikaya Bajji", "Aalu Bajji", "Mirchi Bajji", "Masala Wada", "Palak Pakoda",
        "Tamalapaku Bajji", "Dahi Wada", "Cut Mirchi",
      ]),
      S("rice", "Flavoured Rice", 1, [
        "Biryani", "Fried Rice", "Pulihora", "Lemon Rice", "Mango Pulihora", "Coconut Rice",
        "Jeera Rice", "Aalu Bath", "Waangi Bath", "Bisbella Bath", "Tomato Rice",
      ]),
      S("dal", "Dal", 1, DAL),
      S("fry", "Fry", 1, [
        "Benda Fry", "Benda Pakoda", "Donda Fry", "Donda Pakoda", "Aalu Fry", "Aalu 65",
        "Gobi 65", "Veg. Manchuria", "Aratikaya Fry", "Kandha Fry", "Vankaaya Pakoda",
      ]),
      S("north", "North Indian Curry", 1, [
        "Aalu Mutter", "Aalu Paalak", "Aalu Masala", "Aalu Gobi", "Aalu Capsicum",
        "Aalu Butter Masala", "Bagaara Baigan", "Mixed Veg. Kurma", "Capsicum Masala",
        "Tomato Kurma", "Mirchi Ka Salan", "Malai Koftha", "Chole Masala", "Chole Paalak",
        "Paneer Butter Masala", "Palak Paneer", "Paneer Rajma", "Paneer Babycorn Masala",
        "Capsicum Paneer", "Rajma Paneer", "Phool Makhani", "Babycorn Masala", "Babycorn Gobi",
      ]),
      S("south", "South Indian Curry", 1, SOUTH_CURRY),
      S("liquids", "Liquid", 2, LIQUIDS),
      S("pickles", "Pickles", 1, PICKLES),
      S("chutneys", "Chutneys", 1, CHUTNEYS),
      S("powder", "Powder", 1, POWDERS),
    ],
    included: [
      "White Rice", "Ghee", "Papad", "Chips", "Curd", "Raitha",
      "Ice Cream (Vanilla / Butter Scotch) or Fruit Salad", "Pan", "Green Salad", "Mineral Water",
    ],
  },
};

/* Same in all three PDFs — optional extras for the event (no limit on choices) */
export const EXTRA_MENUS = [
  {
    id: "breakfast",
    title: "Breakfast",
    note: "Served with Sambar, Chutney, Karam Podi & Ghee",
    sections: [
      S("bf-items", "Breakfast Items", null, [
        "Idli", "Wada", "Rasam Wada", "Sambar Wada", "Upma", "Tomatobath", "Semiya Upma", "Puri",
        "Plain Dosa", "Onion Dosa", "Masala Dosa", "Set Dosa", "Uthappa", "Pesarattu",
        "Upma Pesarattu", "Onion Pesarattu", "Mysore Bajji", "Ravva Kesari", "Fruit Kesari",
        "Kattu Pongali",
      ]),
      S("bf-drinks", "Breakfast Drinks", null, ["Coffee", "Tea", "Milk"]),
    ],
  },
  {
    id: "snacks",
    title: "Evening Snacks",
    sections: [
      S("sn-savoury", "Snacks", null, [
        "Onion Pakodi", "Cabbage Pakodi", "Aalu Bonda", "Mysore Bajji", "Aalu Bajji",
        "Aratikaaya Bajji", "Aalu Samosa", "Corn Samosa", "Onion Samosa", "Kaara Bundhi",
        "Mixture",
      ]),
      S("sn-sweets", "Snack Sweets", null, [
        "Khova Burfi", "Mysorepak", "Khaja", "Jhangir", "Badusha", "Kaju Burfi",
      ]),
      S("sn-drinks", "Snack Drinks", null, ["Coffee", "Tea", "Milk"]),
    ],
  },
  {
    id: "saare",
    title: "Saare (Traditional Gift Sweets)",
    sections: [
      S("sa-sweets", "Saare Sweets", null, [
        "Sunnundalu", "Laddu", "Ariselu", "Mysorepak", "Chalimidi", "Kajjikaayalu", "Chakkilaalu",
        "Badusha", "Madatha Kaaja",
      ]),
      S("sa-savoury", "Saare Savouries", null, ["Mixture", "Kaara Bundhi", "Janthikalu", "Murukulu"]),
    ],
  },
];

export const pickLabel = (pick) =>
  pick == null ? "Choose any" : `Choose any ${["", "one", "two", "three", "four"][pick] || pick}`;
