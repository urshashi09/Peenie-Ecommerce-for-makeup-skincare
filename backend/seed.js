const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const indianProducts = {
    cleansers: [
        {
            name: 'Hydrating Gel Face Wash',
            brand: 'Dot & Key',
            price: 295,
            mrp: 350,
            discount: 16,
            rating: 4.3,
            reviews: 1247,
            image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Cleanser',
            type: 'Face Wash',
            description: 'Hydrating gel face wash with cucumber and green tea for oily skin',
            inStock: true
        },
        {
            name: 'Brightening Double Cleansing Kit',
            brand: 'Conscious Chemist',
            price: 628,
            mrp: 898,
            discount: 30,
            rating: 4.7,
            reviews: 2341,
            image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Cleanser',
            type: 'Oil Cleanser',
            description: 'Double cleansing kit with oil cleanser and face wash',
            inStock: true
        },
        {
            name: 'Hydrating Foaming Face Wash',
            brand: 'Cetaphil',
            price: 955,
            mrp: 1050,
            discount: 9,
            rating: 4.8,
            reviews: 5678,
            image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Cleanser',
            type: 'Foaming Cleanser',
            description: 'Gentle foaming face wash with niacinamide for sensitive skin',
            inStock: true
        },
        {
            name: 'Salicylic Acid Face Wash',
            brand: 'The Derma Co',
            price: 349,
            mrp: 499,
            discount: 30,
            rating: 4.5,
            reviews: 3456,
            image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Cleanser',
            type: 'Face Wash',
            description: 'Salicylic acid face wash for acne-prone skin',
            inStock: true
        },
        {
            name: 'Rice Water Bright Face Wash',
            brand: 'Plum Goodness',
            price: 425,
            mrp: 499,
            discount: 15,
            rating: 4.4,
            reviews: 2890,
            image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Cleanser',
            type: 'Face Wash',
            description: 'Rice water brightening face wash for glowing skin',
            inStock: true
        },
        {
            name: 'Micellar Water',
            brand: 'Mamaearth',
            price: 349,
            mrp: 449,
            discount: 22,
            rating: 4.2,
            reviews: 1567,
            image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Cleanser',
            type: 'Micellar Water',
            description: 'Micellar water for gentle makeup removal',
            inStock: true
        },
        {
            name: 'Green Tea Face Wash',
            brand: 'Minimalist',
            price: 395,
            mrp: 495,
            discount: 20,
            rating: 4.6,
            reviews: 1890,
            image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Cleanser',
            type: 'Face Wash',
            description: 'Green tea face wash for oil control',
            inStock: true
        },
        {
            name: 'Creamy Cleanser',
            brand: 'Suganda',
            price: 499,
            mrp: 599,
            discount: 17,
            rating: 4.3,
            reviews: 876,
            image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Cleanser',
            type: 'Cream Cleanser',
            description: 'Creamy cleanser for dry and sensitive skin',
            inStock: true
        },
        {
            name: 'Activated Charcoal Face Wash',
            brand: 'Earth Rhythm',
            price: 375,
            mrp: 499,
            discount: 25,
            rating: 4.1,
            reviews: 654,
            image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Cleanser',
            type: 'Face Wash',
            description: 'Charcoal face wash for deep pore cleansing',
            inStock: true
        },
        {
            name: 'Foaming Face Wash',
            brand: 'Juicy Chemistry',
            price: 650,
            mrp: 750,
            discount: 13,
            rating: 4.5,
            reviews: 432,
            image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Cleanser',
            type: 'Foaming Cleanser',
            description: 'Organic foaming face wash with essential oils',
            inStock: true
        }
    ],

    serums: [
        {
            name: '10% Niacinamide Face Serum',
            brand: 'The Derma Co',
            price: 398,
            mrp: 498,
            discount: 20,
            rating: 4.6,
            reviews: 3421,
            image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Serum',
            type: 'Niacinamide Serum',
            description: '10% Niacinamide serum with zinc for acne control',
            inStock: true
        },
        {
            name: 'Brightening Vitamin C Serum',
            brand: 'Dot & Key',
            price: 595,
            mrp: 695,
            discount: 14,
            rating: 4.5,
            reviews: 1890,
            image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Serum',
            type: 'Vitamin C Serum',
            description: 'Vitamin C brightening serum with kakadu plum',
            inStock: true
        },
        {
            name: '10% Vitamin C Face Serum',
            brand: 'The Derma Co',
            price: 449,
            mrp: 549,
            discount: 18,
            rating: 4.6,
            reviews: 2345,
            image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Serum',
            type: 'Vitamin C Serum',
            description: 'Vitamin C serum for brightening and glow',
            inStock: true
        },
        {
            name: '2% Salicylic Acid Serum',
            brand: 'Minimalist',
            price: 499,
            mrp: 599,
            discount: 17,
            rating: 4.7,
            reviews: 4567,
            image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Serum',
            type: 'Salicylic Acid Serum',
            description: 'Salicylic acid serum for acne and blackheads',
            inStock: true
        },
        {
            name: 'Hyaluronic Acid Serum',
            brand: 'Minimalist',
            price: 549,
            mrp: 649,
            discount: 15,
            rating: 4.8,
            reviews: 5678,
            image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Serum',
            type: 'Hyaluronic Acid Serum',
            description: 'Hyaluronic acid serum for intense hydration',
            inStock: true
        },
        {
            name: 'Retinol 0.3% Serum',
            brand: 'Conscious Chemist',
            price: 649,
            mrp: 899,
            discount: 28,
            rating: 4.4,
            reviews: 1234,
            image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Serum',
            type: 'Retinol Serum',
            description: 'Retinol serum for anti-aging and fine lines',
            inStock: true
        },
        {
            name: 'Alpha Arbutin Serum',
            brand: 'The Derma Co',
            price: 499,
            mrp: 649,
            discount: 23,
            rating: 4.5,
            reviews: 987,
            image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Serum',
            type: 'Alpha Arbutin Serum',
            description: 'Alpha arbutin serum for pigmentation',
            inStock: true
        },
        {
            name: 'Peptide Serum',
            brand: 'Plum Goodness',
            price: 799,
            mrp: 999,
            discount: 20,
            rating: 4.3,
            reviews: 765,
            image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Serum',
            type: 'Peptide Serum',
            description: 'Peptide serum for firming and elasticity',
            inStock: true
        },
        {
            name: 'Ceramide Serum',
            brand: 'Dot & Key',
            price: 695,
            mrp: 795,
            discount: 13,
            rating: 4.4,
            reviews: 543,
            image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Serum',
            type: 'Ceramide Serum',
            description: 'Ceramide serum for barrier repair',
            inStock: true
        },
        {
            name: 'Ferulic Acid Serum',
            brand: 'Suganda',
            price: 699,
            mrp: 899,
            discount: 22,
            rating: 4.2,
            reviews: 321,
            image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Serum',
            type: 'Ferulic Acid Serum',
            description: 'Ferulic acid antioxidant serum',
            inStock: true
        }
    ],

    moisturizers: [
        {
            name: '72HR Hydrating Gel Moisturizer',
            brand: 'Dot & Key',
            price: 445,
            mrp: 495,
            discount: 10,
            rating: 4.5,
            reviews: 1247,
            image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Moisturizer',
            type: 'Gel Moisturizer',
            description: 'Hydrating gel moisturizer with probiotics',
            inStock: true
        },
        {
            name: '0.2% Retinol Moisturizer',
            brand: 'Conscious Chemist',
            price: 374,
            mrp: 649,
            discount: 42,
            rating: 4.4,
            reviews: 892,
            image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Moisturizer',
            type: 'Night Cream',
            description: 'Gentle retinol moisturizer for anti-aging',
            inStock: true
        },
        {
            name: 'Nourishing Night Cream',
            brand: 'Cetaphil',
            price: 1199,
            mrp: 1350,
            discount: 11,
            rating: 4.7,
            reviews: 2345,
            image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Moisturizer',
            type: 'Night Cream',
            description: 'Rich night cream for deep nourishment',
            inStock: true
        },
        {
            name: 'Oil-Free Moisturizer',
            brand: 'Plum Goodness',
            price: 499,
            mrp: 599,
            discount: 17,
            rating: 4.3,
            reviews: 1876,
            image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Moisturizer',
            type: 'Oil-Free Moisturizer',
            description: 'Oil-free moisturizer for acne-prone skin',
            inStock: true
        },
        {
            name: 'Ceramide Moisturizer',
            brand: 'Minimalist',
            price: 499,
            mrp: 599,
            discount: 17,
            rating: 4.6,
            reviews: 3456,
            image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Moisturizer',
            type: 'Cream Moisturizer',
            description: 'Ceramide moisturizer for barrier repair',
            inStock: true
        },
        {
            name: 'Hydrating Gel',
            brand: 'Mamaearth',
            price: 399,
            mrp: 499,
            discount: 20,
            rating: 4.2,
            reviews: 2341,
            image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Moisturizer',
            type: 'Gel Moisturizer',
            description: 'Hydrating gel with aloe vera',
            inStock: true
        },
        {
            name: 'Matte Moisturizer',
            brand: 'The Derma Co',
            price: 449,
            mrp: 549,
            discount: 18,
            rating: 4.4,
            reviews: 1567,
            image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Moisturizer',
            type: 'Matte Moisturizer',
            description: 'Matte finish moisturizer for oily skin',
            inStock: true
        },
        {
            name: 'Day Cream SPF 30',
            brand: 'Suganda',
            price: 599,
            mrp: 799,
            discount: 25,
            rating: 4.3,
            reviews: 654,
            image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Moisturizer',
            type: 'Day Cream',
            description: 'Day cream with SPF 30 protection',
            inStock: true
        },
        {
            name: 'AHA Moisturizer',
            brand: 'Earth Rhythm',
            price: 549,
            mrp: 699,
            discount: 21,
            rating: 4.1,
            reviews: 432,
            image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Moisturizer',
            type: 'Cream Moisturizer',
            description: 'AHA moisturizer for gentle exfoliation',
            inStock: true
        },
        {
            name: 'Niacinamide Moisturizer',
            brand: 'Juicy Chemistry',
            price: 899,
            mrp: 1099,
            discount: 18,
            rating: 4.5,
            reviews: 321,
            image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Moisturizer',
            type: 'Cream Moisturizer',
            description: 'Niacinamide moisturizer for brightening',
            inStock: true
        }
    ],

    sunscreens: [
        {
            name: 'SPF 50 PA+++ Sunscreen',
            brand: 'Dot & Key',
            price: 495,
            mrp: 595,
            discount: 17,
            rating: 4.5,
            reviews: 2345,
            image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Sunscreen',
            type: 'SPF 50',
            description: 'Water resistant sunscreen with SPF 50',
            inStock: true
        },
        {
            name: 'Matte Sunscreen SPF 40',
            brand: 'Conscious Chemist',
            price: 549,
            mrp: 699,
            discount: 21,
            rating: 4.6,
            reviews: 1890,
            image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Sunscreen',
            type: 'Matte Sunscreen',
            description: 'Matte finish sunscreen for oily skin',
            inStock: true
        },
        {
            name: 'Tinted Sunscreen SPF 50',
            brand: 'The Derma Co',
            price: 599,
            mrp: 799,
            discount: 25,
            rating: 4.4,
            reviews: 1567,
            image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Sunscreen',
            type: 'Tinted Sunscreen',
            description: 'Tinted sunscreen with SPF 50',
            inStock: true
        },
        {
            name: 'SPF 50 Sunscreen',
            brand: 'Cetaphil',
            price: 1199,
            mrp: 1350,
            discount: 11,
            rating: 4.8,
            reviews: 3456,
            image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Sunscreen',
            type: 'SPF 50',
            description: 'Gentle sunscreen for sensitive skin',
            inStock: true
        },
        {
            name: 'SPF 30 Sunscreen',
            brand: 'Plum Goodness',
            price: 399,
            mrp: 499,
            discount: 20,
            rating: 4.3,
            reviews: 2341,
            image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Sunscreen',
            type: 'SPF 30',
            description: 'Lightweight sunscreen with SPF 30',
            inStock: true
        },
        {
            name: 'Mineral Sunscreen SPF 50',
            brand: 'Minimalist',
            price: 699,
            mrp: 899,
            discount: 22,
            rating: 4.5,
            reviews: 1987,
            image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Sunscreen',
            type: 'Mineral Sunscreen',
            description: 'Mineral sunscreen with zinc oxide',
            inStock: true
        },
        {
            name: 'Gel Sunscreen SPF 50',
            brand: 'Mamaearth',
            price: 449,
            mrp: 599,
            discount: 25,
            rating: 4.2,
            reviews: 3452,
            image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Sunscreen',
            type: 'Gel Sunscreen',
            description: 'Gel-based sunscreen for oily skin',
            inStock: true
        },
        {
            name: 'SPF 40 Sunscreen',
            brand: 'Suganda',
            price: 599,
            mrp: 799,
            discount: 25,
            rating: 4.3,
            reviews: 876,
            image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Sunscreen',
            type: 'SPF 40',
            description: 'Lightweight sunscreen with SPF 40',
            inStock: true
        },
        {
            name: 'Water Resistant Sunscreen',
            brand: 'Earth Rhythm',
            price: 649,
            mrp: 849,
            discount: 24,
            rating: 4.1,
            reviews: 543,
            image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Sunscreen',
            type: 'Water Resistant',
            description: 'Water resistant sunscreen for outdoor use',
            inStock: true
        },
        {
            name: 'SPF 50 Sunscreen Spray',
            brand: 'Juicy Chemistry',
            price: 899,
            mrp: 1199,
            discount: 25,
            rating: 4.4,
            reviews: 432,
            image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80',
            category: 'Sunscreen',
            type: 'Spray Sunscreen',
            description: 'Convenient sunscreen spray',
            inStock: true
        }
    ]
};

async function main() {
    console.log("Seeding Database...");
    
    // Clear existing products
    await prisma.product.deleteMany({});
    
    const allProducts = [
        ...indianProducts.cleansers,
        ...indianProducts.serums,
        ...indianProducts.moisturizers,
        ...indianProducts.sunscreens
    ];
    
    for (const p of allProducts) {
        await prisma.product.create({
            data: {
                name: p.name,
                brand: p.brand,
                price: p.price,
                mrp: p.mrp,
                discount: p.discount,
                rating: p.rating,
                reviews: p.reviews,
                image: p.image,
                category: p.category,
                type: p.type,
                description: p.description,
                inStock: p.inStock
            }
        });
    }

    console.log("Database Seeded Successfully! Added " + allProducts.length + " products.");
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
