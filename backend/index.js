const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
const Product = require('./models/flower'); // جيب الـ Model لهنا طول
const productRoutes = require('./routes/producstroutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/products', productRoutes);

const addproducts = async () => {
    try {
        // نثبتوا قبل ما نزيدوا: إذا كان الجدول فيه داتا، ما نزيدوش
        const count = await Product.count();
        if (count > 0) {
            console.log('ℹ️ Products already exist, skipping seed.');
            return;
        }

        const flowersData = [
  { category: "WEDDING", name: "Pink Romance Bouquet", price: 89, image: "/images/flower1.jpg" },
  { category: "ANNIVERSARY", name: "Sunshine Collection", price: 65, image: "/images/flower2.jpg" },
  { category: "WEDDING", name: "Pure Elegance", price: 95, image: "/images/flower3.jpg" },
  { category: "GIFTS", name: "Pastel Dream", price: 75, image: "/images/flower4.jpg" },
  { category: "GIFTS", name: "Wild Beauty", price: 70, image: "/images/flower5.jpg" },
  { category: "ANNIVERSARY", name: "Garden Blush", price: 80, image: "/images/flower6.jpg" },
];

        await Product.bulkCreate(flowersData);
        console.log('✅ Products added successfully!');
    } catch (err) {
        console.error('❌ Error adding products:', err);
    }
};

// Sync وحدة بركة تكفي لـ كل شيء
sequelize.sync({ alter: false }).then(() => {
    console.log('✅ Database synced successfully!');
    addproducts(); 
    app.listen(3000, () => {
        console.log('🚀 Server is running on port 3000');
    });
}).catch(err => console.error('❌ Sync error:', err));