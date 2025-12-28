const seedRecycleRequests = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        // Find customer
        const customer = await User.findOne({ email: 'customer@example.com' });

        if (customer) {
            const requests = [
                {
                    userId: customer._id,
                    itemName: 'Old Bike Parts',
                    description: 'Rusted chain and handlebars',
                    category: 'Metal',
                    weight: 3.5,
                    status: 'Pending',
                    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500']
                },
                {
                    userId: customer._id,
                    itemName: 'Cardboard Boxes',
                    description: 'Flattened shipping boxes',
                    category: 'Paper',
                    weight: 2.0,
                    status: 'Pending',
                    images: ['https://images.unsplash.com/photo-1586075010923-2dd45eeed8bd?w=500']
                }
            ];

            await RecycleRequest.deleteMany({});
            await RecycleRequest.insertMany(requests);
            console.log('Recycle Requests seeded!');
        }

        // Also ensure admin exists
        const adminExists = await User.findOne({ email: 'admin@t2t.com' });
        if (!adminExists) {
            const adminUser = await User.create({
                name: 'System Admin',
                email: 'admin@t2t.com',
                password: 'adminpassword', // Will be hashed by pre-save
                role: 'ADMIN'
            });
            console.log('Admin user created');
        }

        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const RecycleRequest = require('./src/models/RecycleRequest');
const User = require('./src/models/User');

dotenv.config();
seedRecycleRequests();
