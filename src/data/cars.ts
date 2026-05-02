import sedan from "@/assets/car-sedan.jpg";
import suv from "@/assets/car-suv.jpg";
import convertible from "@/assets/car-convertible.jpg";
import coupe from "@/assets/car-coupe.jpg";
import sports from "@/assets/car-sports.jpg";
import crossover from "@/assets/car-crossover.jpg";

export type Car = {
  id: string;
  name: string;
  brand: string;
  category: "Sedan" | "SUV" | "Convertible" | "Coupe" | "Sports" | "Crossover";
  pricePerDay: number;
  image: string;
  seats: number;
  transmission: "Automatic" | "Manual";
  fuel: "Petrol" | "Diesel" | "Electric" | "Hybrid";
  topSpeed: number;
  description: string;
  features: string[];
};

export const cars: Car[] = [
  {
    id: "noir-coupe",
    name: "Noir GT",
    brand: "Aurelia",
    category: "Coupe",
    pricePerDay: 2890,
    image: coupe,
    seats: 4,
    transmission: "Automatic",
    fuel: "Electric",
    topSpeed: 250,
    description: "A whisper-quiet electric grand tourer with sculpted carbon panels and a cabin lined in obsidian leather.",
    features: ["Adaptive cruise", "Panoramic roof", "Heated seats", "360° camera", "Premium audio"],
  },
  {
    id: "argento-sedan",
    name: "Argento Lux",
    brand: "Vermeer",
    category: "Sedan",
    pricePerDay: 1990,
    image: sedan,
    seats: 5,
    transmission: "Automatic",
    fuel: "Hybrid",
    topSpeed: 240,
    description: "An executive sedan engineered for long highway compositions. Smooth, silent, deeply confident.",
    features: ["Massage seats", "Night vision", "Lane assist", "Wireless charging"],
  },
  {
    id: "alba-suv",
    name: "Alba Six",
    brand: "Northwind",
    category: "SUV",
    pricePerDay: 2590,
    image: suv,
    seats: 7,
    transmission: "Automatic",
    fuel: "Petrol",
    topSpeed: 220,
    description: "Tall, commanding, and quietly opulent. Built for weekend escapes that look like film stills.",
    features: ["AWD", "Captain seats", "Tow package", "Off-road mode"],
  },
  {
    id: "rosso-spyder",
    name: "Rosso Spyder",
    brand: "Lucca",
    category: "Convertible",
    pricePerDay: 3490,
    image: convertible,
    seats: 2,
    transmission: "Manual",
    fuel: "Petrol",
    topSpeed: 285,
    description: "Top down, throttle open. A two-seat roadster tuned for coastal roads and golden hours.",
    features: ["Soft top", "Sport exhaust", "Bucket seats", "Launch control"],
  },
  {
    id: "indigo-sport",
    name: "Indigo R",
    brand: "Halden",
    category: "Sports",
    pricePerDay: 4190,
    image: sports,
    seats: 2,
    transmission: "Automatic",
    fuel: "Petrol",
    topSpeed: 320,
    description: "Front-mid V8, race-bred suspension, and a cockpit that feels surgical. Pure intent.",
    features: ["Carbon brakes", "Track mode", "Roll cage", "Telemetry app"],
  },
  {
    id: "champagne-cross",
    name: "Champagne One",
    brand: "Vermeer",
    category: "Crossover",
    pricePerDay: 2190,
    image: crossover,
    seats: 5,
    transmission: "Automatic",
    fuel: "Hybrid",
    topSpeed: 215,
    description: "An urban crossover with a tailor's touch. Soft-close doors, quilted leather, ambient warmth.",
    features: ["HUD", "Quilted leather", "Auto park", "Air suspension"],
  },
];

export const getCar = (id: string) => cars.find((c) => c.id === id);
