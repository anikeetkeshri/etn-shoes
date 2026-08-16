
import bag1 from "../components/images/bag1.jpg";
import belt1 from "../components/images/belt1.jpg";

import boot1 from "../components/images/boot1.jpg";
import formal1 from "../components/images/formal1.jpg";
import kid1 from "../components/images/kid1.jpg";
import sandal1 from "../components/images/sandal1.jpg";
import school1 from "../components/images/school1.jpg";
import slipper1 from "../components/images/slipper1.jpg";
import sneaker1 from "../components/images/sneaker1.jpg";


const shoeSizes = [6, 7, 8, 9, 10];


// =====================================================
// PRODUCT IMAGE SETS
// For demo: same category image is intentionally repeated
// =====================================================

const categoryImages = {
    Bags: [bag1, bag1, bag1, bag1],
    Belts: [belt1, belt1, belt1, belt1],
    Boots: [boot1, boot1, boot1, boot1],
    Formal: [formal1, formal1, formal1, formal1],
    Kids: [kid1, kid1, kid1, kid1],
    Sandals: [sandal1, sandal1, sandal1, sandal1],
    School: [school1, school1, school1, school1],
    Slippers: [slipper1, slipper1, slipper1, slipper1],
    Casual: [sneaker1, sneaker1, sneaker1, sneaker1]
};


// =====================================================
// HELPER FOR SHOE PRODUCTS
// =====================================================

const shoeDetails = (category) => ({
    colors: [
        {
            name: "Black",
            images: categoryImages[category]
        },
        {
            name: "Brown",
            images: categoryImages[category]
        }
    ],
    sizes: shoeSizes
});


// =====================================================
// PRODUCTS
// =====================================================

const products = [

    // =========================
    // BAGS
    // =========================

    {
        id: 1,
        name: "Classic Travel Bag",
        category: "Bags",
        gender: "Men",
        image: bag1,
        price: 1299
    },

    {
        id: 2,
        name: "Premium Shoulder Bag",
        category: "Bags",
        gender: "Women",
        image: bag1,
        price: 999,
        featured: true
    },

    {
        id: 3,
        name: "Everyday Backpack",
        category: "Bags",
        gender: "Men",
        image: bag1,
        price: 1499
    },


    // =========================
    // BELTS
    // =========================

    {
        id: 4,
        name: "Classic Black Belt",
        category: "Belts",
        gender: "Men",
        image: belt1,
        price: 499
    },

    {
        id: 8,
        name: "Classic Buckle Belt",
        category: "Belts",
        gender: "Women",
        image: belt1,
        price: 649,
        featured: true
    },


    // =========================
    // BOOTS
    // =========================

    {
        id: 9,
        name: "Classic Black Boots",
        category: "Boots",
        gender: "Men",
        image: boot1,
        price: 1999,
        ...shoeDetails("Boots")
    },

    {
        id: 10,
        name: "Brown Casual Boots",
        category: "Boots",
        gender: "Men",
        image: boot1,
        price: 2199,
        ...shoeDetails("Boots")
    },

    {
        id: 11,
        name: "Urban Boots",
        category: "Boots",
        gender: "Men",
        image: boot1,
        price: 1899,
        ...shoeDetails("Boots")
    },

    {
        id: 12,
        name: "Premium Chelsea Boots",
        category: "Boots",
        gender: "Men",
        image: boot1,
        price: 2499,
        ...shoeDetails("Boots")
    },

    {
        id: 13,
        name: "Rugged Outdoor Boots",
        category: "Boots",
        gender: "Men",
        image: boot1,
        price: 2299,
        featured: true,
        ...shoeDetails("Boots")
    },


    // =========================
    // FORMAL
    // =========================

    {
        id: 14,
        name: "Classic Formal Shoes",
        category: "Formal",
        gender: "Men",
        image: formal1,
        price: 1799,
        ...shoeDetails("Formal")
    },

    {
        id: 15,
        name: "Black Office Shoes",
        category: "Formal",
        gender: "Men",
        image: formal1,
        price: 1599,
        ...shoeDetails("Formal")
    },

    {
        id: 16,
        name: "Brown Formal Shoes",
        category: "Formal",
        gender: "Men",
        image: formal1,
        price: 1899,
        ...shoeDetails("Formal")
    },

    {
        id: 17,
        name: "Premium Derby Shoes",
        category: "Formal",
        gender: "Men",
        image: formal1,
        price: 2199,
        ...shoeDetails("Formal")
    },

    {
        id: 18,
        name: "Classic Oxford Shoes",
        category: "Formal",
        gender: "Men",
        image: formal1,
        price: 2299,
        ...shoeDetails("Formal")
    },

    {
        id: 19,
        name: "Office Comfort Shoes",
        category: "Formal",
        gender: "Men",
        image: formal1,
        price: 1699,
        ...shoeDetails("Formal")
    },

    {
        id: 20,
        name: "Elegant Black Shoes",
        category: "Formal",
        gender: "Men",
        image: formal1,
        price: 1999,
        ...shoeDetails("Formal")
    },

    {
        id: 21,
        name: "Classic Brown Derby",
        category: "Formal",
        gender: "Men",
        image: formal1,
        price: 1899,
        featured: true,
        ...shoeDetails("Formal")
    },

    {
        id: 22,
        name: "Formal Lace-Up Shoes",
        category: "Formal",
        gender: "Men",
        image: formal1,
        price: 1799,
        ...shoeDetails("Formal")
    },

    {
        id: 23,
        name: "Executive Formal Shoes",
        category: "Formal",
        gender: "Men",
        image: formal1,
        price: 2399,
        ...shoeDetails("Formal")
    },

    {
        id: 24,
        name: "Slim Formal Shoes",
        category: "Formal",
        gender: "Men",
        image: formal1,
        price: 1699,
        ...shoeDetails("Formal")
    },

    {
        id: 25,
        name: "Premium Office Shoes",
        category: "Formal",
        gender: "Men",
        image: formal1,
        price: 2099,
        ...shoeDetails("Formal")
    },

    {
        id: 26,
        name: "Classic Wedding Shoes",
        category: "Formal",
        gender: "Men",
        image: formal1,
        price: 2499,
        ...shoeDetails("Formal")
    },


    // =========================
    // KIDS
    // =========================

    {
        id: 27,
        name: "Kids Casual Shoes",
        category: "Kids",
        gender: "Kids",
        image: kid1,
        price: 799,
        ...shoeDetails("Kids")
    },

    {
        id: 28,
        name: "Kids School Shoes",
        category: "Kids",
        gender: "Kids",
        image: kid1,
        price: 699,
        ...shoeDetails("Kids")
    },

    {
        id: 29,
        name: "Kids Sport Shoes",
        category: "Kids",
        gender: "Kids",
        image: kid1,
        price: 899,
        ...shoeDetails("Kids")
    },

    {
        id: 30,
        name: "Kids Party Shoes",
        category: "Kids",
        gender: "Kids",
        image: kid1,
        price: 999,
        featured: true,
        ...shoeDetails("Kids")
    },


    // =========================
    // SANDALS
    // =========================

    {
        id: 31,
        name: "Classic Sandals",
        category: "Sandals",
        gender: "Men",
        image: sandal1,
        price: 699,
        ...shoeDetails("Sandals")
    },

    {
        id: 32,
        name: "Comfort Sandals",
        category: "Sandals",
        gender: "Men",
        image: sandal1,
        price: 749,
        ...shoeDetails("Sandals")
    },

    {
        id: 33,
        name: "Daily Wear Sandals",
        category: "Sandals",
        gender: "Men",
        image: sandal1,
        price: 599,
        ...shoeDetails("Sandals")
    },

    {
        id: 34,
        name: "Premium Sandals",
        category: "Sandals",
        gender: "Men",
        image: sandal1,
        price: 899,
        ...shoeDetails("Sandals")
    },

    {
        id: 35,
        name: "Casual Sandals",
        category: "Sandals",
        gender: "Men",
        image: sandal1,
        price: 649,
        ...shoeDetails("Sandals")
    },

    {
        id: 36,
        name: "Outdoor Sandals",
        category: "Sandals",
        gender: "Men",
        image: sandal1,
        price: 999,
        ...shoeDetails("Sandals")
    },

    {
        id: 37,
        name: "Comfort Walk Sandals",
        category: "Sandals",
        gender: "Women",
        image: sandal1,
        price: 799,
        ...shoeDetails("Sandals")
    },

    {
        id: 38,
        name: "Stylish Sandals",
        category: "Sandals",
        gender: "Women",
        image: sandal1,
        price: 849,
        ...shoeDetails("Sandals")
    },

    {
        id: 39,
        name: "Classic Brown Sandals",
        category: "Sandals",
        gender: "Women",
        image: sandal1,
        price: 699,
        ...shoeDetails("Sandals")
    },

    {
        id: 40,
        name: "Everyday Sandals",
        category: "Sandals",
        gender: "Women",
        image: sandal1,
        price: 599,
        ...shoeDetails("Sandals")
    },

    {
        id: 41,
        name: "Modern Sandals",
        category: "Sandals",
        gender: "Women",
        image: sandal1,
        price: 799,
        featured: true,
        ...shoeDetails("Sandals")
    },

    {
        id: 42,
        name: "Premium Comfort Sandals",
        category: "Sandals",
        gender: "Women",
        image: sandal1,
        price: 949,
        ...shoeDetails("Sandals")
    },

    {
        id: 43,
        name: "Summer Sandals",
        category: "Sandals",
        gender: "Women",
        image: sandal1,
        price: 649,
        ...shoeDetails("Sandals")
    },

    {
        id: 44,
        name: "Casual Strap Sandals",
        category: "Sandals",
        gender: "Women",
        image: sandal1,
        price: 699,
        ...shoeDetails("Sandals")
    },

    {
        id: 45,
        name: "Classic Leather Sandals",
        category: "Sandals",
        gender: "Women",
        image: sandal1,
        price: 999,
        ...shoeDetails("Sandals")
    },

    {
        id: 46,
        name: "Urban Sandals",
        category: "Sandals",
        gender: "Women",
        image: sandal1,
        price: 749,
        ...shoeDetails("Sandals")
    },

    {
        id: 47,
        name: "Lightweight Sandals",
        category: "Sandals",
        gender: "Women",
        image: sandal1,
        price: 599,
        ...shoeDetails("Sandals")
    },

    {
        id: 48,
        name: "Premium Strap Sandals",
        category: "Sandals",
        gender: "Women",
        image: sandal1,
        price: 899,
        ...shoeDetails("Sandals")
    },


    // =========================
    // SCHOOL SHOES
    // =========================

    {
        id: 49,
        name: "Classic School Shoes",
        category: "School",
        gender: "Kids",
        image: school1,
        price: 699,
        ...shoeDetails("School")
    },

    {
        id: 50,
        name: "Black School Shoes",
        category: "School",
        gender: "Kids",
        image: school1,
        price: 749,
        ...shoeDetails("School")
    },

    {
        id: 51,
        name: "Comfort School Shoes",
        category: "School",
        gender: "Kids",
        image: school1,
        price: 799,
        ...shoeDetails("School")
    },

    {
        id: 52,
        name: "Premium School Shoes",
        category: "School",
        gender: "Kids",
        image: school1,
        price: 899,
        ...shoeDetails("School")
    },


    // =========================
    // SLIPPERS
    // =========================

    {
        id: 53,
        name: "Everyday Slippers",
        category: "Slippers",
        gender: "Men",
        image: slipper1,
        price: 299,
        ...shoeDetails("Slippers")
    },

    {
        id: 54,
        name: "Comfort Slippers",
        category: "Slippers",
        gender: "Men",
        image: slipper1,
        price: 349,
        ...shoeDetails("Slippers")
    },

    {
        id: 55,
        name: "Classic Slippers",
        category: "Slippers",
        gender: "Men",
        image: slipper1,
        price: 299,
        ...shoeDetails("Slippers")
    },

    {
        id: 56,
        name: "Casual Slippers",
        category: "Slippers",
        gender: "Men",
        image: slipper1,
        price: 399,
        ...shoeDetails("Slippers")
    },

    {
        id: 57,
        name: "Premium Slippers",
        category: "Slippers",
        gender: "Men",
        image: slipper1,
        price: 449,
        ...shoeDetails("Slippers")
    },

    {
        id: 58,
        name: "Daily Wear Slippers",
        category: "Slippers",
        gender: "Men",
        image: slipper1,
        price: 299,
        featured: true,
        ...shoeDetails("Slippers")
    },

    {
        id: 60,
        name: "Modern Slippers",
        category: "Slippers",
        gender: "Women",
        image: slipper1,
        price: 349,
        ...shoeDetails("Slippers")
    },

    {
        id: 61,
        name: "Classic Brown Slippers",
        category: "Slippers",
        gender: "Women",
        image: slipper1,
        price: 299,
        ...shoeDetails("Slippers")
    },

    {
        id: 62,
        name: "Outdoor Slippers",
        category: "Slippers",
        gender: "Women",
        image: slipper1,
        price: 449,
        ...shoeDetails("Slippers")
    },

    {
        id: 63,
        name: "Lightweight Slippers",
        category: "Slippers",
        gender: "Women",
        image: slipper1,
        price: 299,
        ...shoeDetails("Slippers")
    },

    {
        id: 64,
        name: "Comfort Walk Slippers",
        category: "Slippers",
        gender: "Women",
        image: slipper1,
        price: 399,
        ...shoeDetails("Slippers")
    },

    {
        id: 65,
        name: "Stylish Slippers",
        category: "Slippers",
        gender: "Women",
        image: slipper1,
        price: 349,
        ...shoeDetails("Slippers")
    },

    {
        id: 66,
        name: "Premium Comfort Slippers",
        category: "Slippers",
        gender: "Women",
        image: slipper1,
        price: 499,
        ...shoeDetails("Slippers")
    },


    // =========================
    // CASUAL
    // =========================

    {
        id: 67,
        name: "Classic Casual Shoes",
        category: "Casual",
        gender: "Men",
        image: sneaker1,
        price: 1199,
        ...shoeDetails("Casual")
    },

    {
        id: 68,
        name: "Urban Casual Shoes",
        category: "Casual",
        gender: "Men",
        image: sneaker1,
        price: 1299,
        ...shoeDetails("Casual")
    },

    {
        id: 69,
        name: "Daily Wear Casuals",
        category: "Casual",
        gender: "Men",
        image: sneaker1,
        price: 999,
        ...shoeDetails("Casual")
    },

    {
        id: 70,
        name: "Comfort Casual Shoes",
        category: "Casual",
        gender: "Men",
        image: sneaker1,
        price: 1099,
        ...shoeDetails("Casual")
    },

    {
        id: 71,
        name: "Premium Casual Shoes",
        category: "Casual",
        gender: "Men",
        image: sneaker1,
        price: 1499,
        ...shoeDetails("Casual")
    },

    {
        id: 72,
        name: "Street Casual Shoes",
        category: "Casual",
        gender: "Men",
        image: sneaker1,
        price: 1299,
        ...shoeDetails("Casual")
    },

    {
        id: 73,
        name: "Classic White Casuals",
        category: "Casual",
        gender: "Men",
        image: sneaker1,
        price: 1399,
        featured: true,
        ...shoeDetails("Casual")
    },

    {
        id: 75,
        name: "Everyday Casuals",
        category: "Casual",
        gender: "Women",
        image: sneaker1,
        price: 999,
        ...shoeDetails("Casual")
    },

    {
        id: 76,
        name: "Stylish Casual Shoes",
        category: "Casual",
        gender: "Women",
        image: sneaker1,
        price: 1399,
        ...shoeDetails("Casual")
    },

    {
        id: 77,
        name: "Lightweight Casuals",
        category: "Casual",
        gender: "Women",
        image: sneaker1,
        price: 1099,
        ...shoeDetails("Casual")
    },

    {
        id: 78,
        name: "Comfort Walk Casuals",
        category: "Casual",
        gender: "Women",
        image: sneaker1,
        price: 1199,
        ...shoeDetails("Casual")
    },

    {
        id: 79,
        name: "Premium Street Shoes",
        category: "Casual",
        gender: "Women",
        image: sneaker1,
        price: 1599,
        ...shoeDetails("Casual")
    },

    {
        id: 80,
        name: "Classic Lace-Up Casuals",
        category: "Casual",
        gender: "Women",
        image: sneaker1,
        price: 1299,
        ...shoeDetails("Casual")
    },

    {
        id: 81,
        name: "Urban Comfort Shoes",
        category: "Casual",
        gender: "Women",
        image: sneaker1,
        price: 1199,
        ...shoeDetails("Casual")
    },

    {
        id: 82,
        name: "Daily Style Casuals",
        category: "Casual",
        gender: "Women",
        image: sneaker1,
        price: 1099,
        ...shoeDetails("Casual")
    }

];

export default products;
