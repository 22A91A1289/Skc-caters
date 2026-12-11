/* Menu packages shared by the Menu section and the Booking page */

export const MENU_API = "https://skc-backend-1ax0.onrender.com/api/menu";

export const MENUS = {
  standard: {
    label: "Standard",
    blurb: "Our most-loved spread: sweets, starters, South & North Indian.",
    footer:
      "Served with complementary Welcome Drinks, Soups, Rotis, Flavor Rice, Dal, Sambar/Rasam, Pickles, and Dessert.",
  },
  traditional: {
    label: "Traditional",
    blurb: "A classic Telugu Brahmin feast, served the way it always has been.",
    footer:
      "Served with complementary Hot Items (Bajji/Wada), Vegetable Curries, Sambar/Rasam, Pickles, Chutneys, Powders, White Rice, Curd & Ghee, and Ice Cream.",
  },
  economic: {
    label: "Economic",
    blurb: "Wholesome and generous, ideal for larger gatherings.",
    footer:
      "Served with complementary Sweets, Rotis, Flavor Rice, Vegetable Fry, Sambar/Rasam, Pickles, Chutneys, Powders, White Rice Staples, Ice Cream, and Pan.",
  },
};

/* Which categories show for each menu, in order */
export const CATEGORY_ORDER = {
  standard: [
    "Sweets & Starters",
    "Snacks",
    "Breakfast",
    "South Indian Curry",
    "North Indian Dishes",
    "Saree",
  ],
  traditional: [
    "Flavored Rice",
    "Snacks",
    "Breakfast",
    "Sweets",
    "Dal & Fry Items",
    "Saree",
  ],
  economic: [
    "Dal & Hot Items",
    "Snacks",
    "Breakfast",
    "South Indian Curry",
    "North Indian Dishes",
    "Saree",
  ],
};

export const categoriesFor = (menu, key) =>
  (CATEGORY_ORDER[key] || [])
    .map((name) => menu.find((c) => c.name === name))
    .filter(Boolean);
