require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../src/models/User');

const seedUser = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log('📦 Connected to MongoDB');

        const sampleUser = {
            name: 'Ravi Rajhans',
            phone: '9876543210',
            email: 'test@example.com',
            state: 'Delhi',
            city: 'New Delhi',
            password: 'password123',
            isVerified: true,
            role: 'user'
        };

        const existingUser = await User.findOne({
            $or: [{ email: sampleUser.email }, { phone: sampleUser.phone }]
        });

        if (existingUser) {
            console.log('⚠️  User already exists');
            if (!existingUser.password) {
                console.log('🔄 Updating user with password...');
                const hashedPassword = await bcrypt.hash(sampleUser.password, 10);
                existingUser.password = hashedPassword;
                await existingUser.save();
                console.log('✅ User password updated');
            }
        } else {
            console.log('🆕 Creating new user...');
            const hashedPassword = await bcrypt.hash(sampleUser.password, 10);
            await User.create({
                ...sampleUser,
                password: hashedPassword
            });
            console.log('✅ User created successfully');
        }

        console.log('✨ Seed completed');
        process.exit(0);
    } catch (error) {
        console.error('❌ Seed failed:', error);
        process.exit(1);
    }
};

seedUser();
