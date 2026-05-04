/**
 * Firestore seed snippet for restaurants.
 *
 * Usage:
 * 1) Ensure your firebase app config is initialized.
 * 2) Run this file in a Node/Expo script environment with access to Firestore.
 * 3) Adjust sample data as needed.
 */

import { getFirestore, collection, addDoc } from "firebase/firestore";
import { app } from "../config/firebaseConfig";

const db = getFirestore(app);

const restaurantsSeed = [
  {
    name: "Vegas Strip Cafe",
    address: "123 Main Street, Suite 150, Las Vegas, NV 89109",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    category: "Fine Dining",
    tablesRemaining: 3,
    opening: "10:00 AM",
    closing: "11:30 PM",
  },
  {
    name: "Skyline Terrace",
    address: "4250 Salzedo St, Miami, FL 33146",
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80",
    category: "Rooftop Terrace",
    tablesRemaining: 5,
    opening: "12:00 PM",
    closing: "12:00 AM",
  },
  {
    name: "Urban Fork New",
    address: "789 Pine Street, Seattle, WA 98101",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80",
    category: "New Opening",
    tablesRemaining: 2,
    opening: "09:00 AM",
    closing: "10:30 PM",
  },
];

export async function seedRestaurants() {
  for (const restaurant of restaurantsSeed) {
    await addDoc(collection(db, "restaurants"), restaurant);
  }
  console.log("Restaurant seed completed");
}

// Uncomment to execute directly:
// seedRestaurants().catch(console.error);
