// src/data/mockData.js
/**
 * Mock Data for ECOtrack Application
 * Contains sustainable products and dashboard statistics
 */

export const sustainableProducts = [
  {
    id: 1,
    name: "Bamboo Toothbrush",
    category: "Personal Care",
    rating: 4.8,
    description: "Biodegradable handle with plant-based bristles. Zero plastic waste.",
    imageIcon: "fas fa-tooth"
  },
  {
    id: 2,
    name: "Reusable Produce Bags",
    category: "Kitchen & Home",
    rating: 4.6,
    description: "Set of 6 mesh bags - perfect for fruits and vegetables. Washable.",
    imageIcon: "fas fa-shopping-bag"
  },
  {
    id: 3,
    name: "Solar Power Bank",
    category: "Electronics",
    rating: 4.5,
    description: "10,000mAh with solar charging. Eco-friendly portable energy.",
    imageIcon: "fas fa-sun"
  },
  {
    id: 4,
    name: "Stainless Steel Water Bottle",
    category: "Kitchen & Home",
    rating: 4.9,
    description: "Vacuum insulated, keeps drinks cold/hot for 24 hours. BPA-free.",
    imageIcon: "fas fa-tint"
  },
  {
    id: 5,
    name: "Compostable Trash Bags",
    category: "Household",
    rating: 4.3,
    description: "Made from plant starches. Breaks down in 90 days.",
    imageIcon: "fas fa-trash"
  },
  {
    id: 6,
    name: "Organic Cotton T-Shirt",
    category: "Clothing",
    rating: 4.7,
    description: "Fair trade certified. Uses 91% less water than conventional cotton.",
    imageIcon: "fas fa-tshirt"
  },
  {
    id: 7,
    name: "Beeswax Food Wraps",
    category: "Kitchen & Home",
    rating: 4.4,
    description: "Reusable alternative to plastic wrap. Washable and compostable.",
    imageIcon: "fas fa-utensils"
  },
  {
    id: 8,
    name: "Recycled Notebook",
    category: "Office",
    rating: 4.2,
    description: "100% post-consumer waste paper. Soy-based ink.",
    imageIcon: "fas fa-book"
  }
];

export const sustainabilityStats = [
  {
    icon: "fas fa-chart-line",
    value: "2,450",
    unit: "kg",
    label: "Waste Reduced"
  },
  {
    icon: "fas fa-recycle",
    value: "8,921",
    unit: "items",
    label: "Products Recycled"
  },
  {
    icon: "fas fa-leaf",
    value: "12.4",
    unit: "tons",
    label: "Carbon Footprint Saved"
  },
  {
    icon: "fas fa-shopping-cart",
    value: "15,342",
    unit: "",
    label: "Sustainable Purchases"
  }
];

export const sustainabilityTrends = [
  { month: 'Jan', wasteReduced: 320, productsRecycled: 540, carbonSaved: 1.4 },
  { month: 'Feb', wasteReduced: 410, productsRecycled: 620, carbonSaved: 1.8 },
  { month: 'Mar', wasteReduced: 460, productsRecycled: 715, carbonSaved: 2.1 },
  { month: 'Apr', wasteReduced: 520, productsRecycled: 790, carbonSaved: 2.6 },
  { month: 'May', wasteReduced: 600, productsRecycled: 860, carbonSaved: 3.0 },
  { month: 'Jun', wasteReduced: 680, productsRecycled: 930, carbonSaved: 3.5 }
];

export const categoryBreakdown = [
  { name: 'Kitchen & Home', value: 34 },
  { name: 'Electronics', value: 18 },
  { name: 'Personal Care', value: 16 },
  { name: 'Clothing', value: 14 },
  { name: 'Office', value: 12 },
  { name: 'Household', value: 6 }
];