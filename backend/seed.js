const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./src/models/User');
const Product = require('./src/models/Product');

dotenv.config();

// Sample data
const users = [
    {
        name: 'John Seller',
        email: 'seller@example.com',
        password: 'password123',
        role: 'SELLER',
        address: '123 Green Street, Eco City'
    },
    {
        name: 'Jane Customer',
        email: 'customer@example.com',
        password: 'password123',
        role: 'CUSTOMER',
        address: '456 Recycle Avenue, Eco City'
    }
];

const products = [
    {
        title: 'Vintage Wooden Chair',
        description: 'Beautiful vintage wooden chair in excellent condition. Perfect for your dining room or study.',
        category: 'Furniture',
        condition: 'Used',
        price: 45.99,
        quantity: 2,
        images: ['https://images.unsplash.com/photo-1503602642458-232111445657?w=500'],
        status: 'Active',
        ecoScore: 9,
        materials: ['Wood', 'Natural Varnish']
    },
    {
        title: 'Recycled Plastic Bottles (100 pcs)',
        description: 'Clean plastic bottles ready for recycling. Help the environment!',
        category: 'Recyclables',
        condition: 'Recyclable',
        price: 5.00,
        quantity: 50,
        images: ['https://images.unsplash.com/photo-1572459290904-6ef2e2c6f1e9?w=500'],
        status: 'Active',
        ecoScore: 10,
        materials: ['PET Plastic']
    },
    {
        title: 'Refurbished Laptop - Dell Latitude',
        description: 'Dell Latitude E7450, Intel i5, 8GB RAM, 256GB SSD. Fully tested and working.',
        category: 'Electronics',
        condition: 'Used',
        price: 299.99,
        quantity: 1,
        images: ['https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500'],
        status: 'Active',
        ecoScore: 7,
        materials: ['Metal', 'Plastic', 'Silicon']
    },
    {
        title: 'Organic Compost Bin',
        description: 'Turn your kitchen waste into nutrient-rich compost. Eco-friendly solution.',
        category: 'Garden',
        condition: 'New',
        price: 39.99,
        quantity: 10,
        images: ['https://images.unsplash.com/photo-1604187351574-c75ca79f5807?w=500'],
        status: 'Active',
        ecoScore: 10,
        materials: ['Recycled Plastic']
    },
    {
        title: 'Secondhand Books Bundle (10 books)',
        description: 'Mixed genre collection of popular novels. All in good condition.',
        category: 'Books',
        condition: 'Used',
        price: 25.00,
        quantity: 5,
        images: ['https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500'],
        status: 'Active',
        ecoScore: 9,
        materials: ['Paper']
    },
    {
        title: 'Upcycled Glass Lamp',
        description: 'Handmade lamp from recycled wine bottles. Unique piece for your home.',
        category: 'Home Decor',
        condition: 'New',
        price: 65.00,
        quantity: 3,
        images: ['https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=500'],
        status: 'Active',
        ecoScore: 10,
        materials: ['Glass', 'Copper', 'Wood']
    }
];

const seedDatabase = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected for seeding...');

        // Clear existing data
        await User.deleteMany({});
        await Product.deleteMany({});
        console.log('Cleared existing data');

        // Create users
        const createdUsers = await User.create(users);
        console.log('Users created:', createdUsers.length);

        // Assign seller ID to products
        const sellerId = createdUsers.find(user => user.role === 'SELLER')._id;
        const productsWithSeller = products.map(product => ({
            ...product,
            sellerId
        }));

        // Create products
        const createdProducts = await Product.create(productsWithSeller);
        console.log('Products created:', createdProducts.length);

        console.log('\n✅ Database seeded successfully!');
        console.log('\n📝 Sample Login Credentials:');
        console.log('Seller Account:');
        console.log('  Email: seller@example.com');
        console.log('  Password: password123');
        console.log('\nCustomer Account:');
        console.log('  Email: customer@example.com');
        console.log('  Password: password123');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
