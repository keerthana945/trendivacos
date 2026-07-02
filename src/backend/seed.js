import mongoose from 'mongoose';
import connectDB from './config/db.js';
import Product from './models/Product.js';
import User from './models/User.js';
import Booking from './models/Booking.js';
import Order from './models/Order.js';
import Testimonial from './models/Testimonial.js';

const products = [
  // FACE MAKEUP
  {
    name: 'Radiance Foundation',
    price: 2000,
    description: 'Long-lasting foundation with natural finish',
    images: ['https://images.unsplash.com/photo-1571875257727-256c39da42af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    category: 'Face',
    countInStock: 50,
    rating: 4.8,
    numReviews: 25,
    isFeatured: true,
    isNew: false,
    ingredients: 'Water, Titanium Dioxide, Zinc Oxide',
    howToUse: 'Apply evenly on clean face and blend'
  },

  {
    name: 'Bronze Glow Bronzer',
    price: 1800,
    description: 'Natural bronzer for sun-kissed glow',
    images: ['https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    category: 'Face',
    countInStock: 35,
    rating: 4.6,
    numReviews: 18,
    isFeatured: false,
    isNew: true,
    ingredients: 'Mica, Titanium Dioxide, Iron Oxides',
    howToUse: 'Apply to cheekbones and forehead for contouring'
  },
  {
    name: 'Diamond Highlighter',
    price: 2200,
    description: 'Shimmering highlighter for radiant glow',
    images: ['/assets/images/diamond-highlighter.jpg'],
    category: 'Face',
    countInStock: 25,
    rating: 4.7,
    numReviews: 20,
    isFeatured: true,
    isNew: false,
    ingredients: 'Mica, Silica, Titanium Dioxide',
    howToUse: 'Apply to high points of face for illumination'
  },
  {
    name: 'Setting Powder',
    price: 1200,
    description: 'Translucent powder to set makeup',
    images: ['/assets/images/setting-powder.jpg'],
    category: 'Face',
    countInStock: 40,
    rating: 4.5,
    numReviews: 15,
    isFeatured: false,
    isNew: false,
    ingredients: 'Talc, Silica, Zinc Stearate',
    howToUse: 'Apply with brush over foundation'
  },

  // EYE MAKEUP
  {
    name: 'Mate Eyeshadow Palette',
    price: 999,
    description: 'Matte eyeshadow palette with 12 shades',
    images: ['https://tse3.mm.bing.net/th/id/OIP.Wg4U1a2820sgotFe_MdMDgHaEK?pid=Api&P=0&h=180', 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    category: 'Eyes',
    countInStock: 25,
    rating: 4.7,
    numReviews: 15,
    isFeatured: false,
    isNew: true,
    ingredients: 'Mica, Talc, Pigments',
    howToUse: 'Apply with eyeshadow brush for desired look'
  },
  {
    name: 'Volume Mascara',
    price: 850,
    description: 'Volumizing mascara for dramatic lashes',
    images: ['/assets/images/volume-mascara.jpg'],
    category: 'Eyes',
    countInStock: 35,
    rating: 4.5,
    numReviews: 22,
    isFeatured: false,
    isNew: false,
    ingredients: 'Water, Beeswax, Carnauba Wax',
    howToUse: 'Apply from base to tips of lashes'
  },
  {
    name: 'Waterproof Eyeliner',
    price: 400,
    description: 'Long-lasting waterproof eyeliner for precise definition',
    images: ['/assets/images/waterproof-eyeliner.jpg'],
    category: 'Eyes',
    countInStock: 30,
    rating: 4.4,
    numReviews: 14,
    isFeatured: false,
    isNew: false,
    ingredients: 'Water, Beeswax, Pigments',
    howToUse: 'Apply along lash line for desired look'
  },
  {
    name: 'Brow Perfect Pencil',
    price: 600,
    description: 'Precision eyebrow pencil for defined brows',
    images: ['/assets/images/brow-perfect-pencil.jpg'],
    category: 'Eyes',
    countInStock: 45,
    rating: 4.3,
    numReviews: 12,
    isFeatured: false,
    isNew: true,
    ingredients: 'Beeswax, Carnauba Wax, Pigments',
    howToUse: 'Fill and define eyebrows with short strokes'
  },

  // LIP MAKEUP
  {
    name: 'Velvet Lipstick',
    price: 1200,
    description: 'Creamy matte lipstick in multiple shades',
    images: ['https://images.unsplash.com/photo-1586495777744-4413f21062fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    category: 'Lips',
    countInStock: 30,
    rating: 4.6,
    numReviews: 18,
    isFeatured: false,
    isNew: true,
    ingredients: 'Castor Oil, Beeswax, Pigments',
    howToUse: 'Apply directly to lips or use with lip liner'
  },
  {
    name: 'Plush Lip Gloss',
    price: 800,
    description: 'Hydrating lip gloss with natural shine',
    images: ['/assets/images/plush-lip-gloss.jpg'],
    category: 'Lips',
    countInStock: 40,
    rating: 4.4,
    numReviews: 16,
    isFeatured: false,
    isNew: false,
    ingredients: 'Castor Oil, Vitamin E, Mica',
    howToUse: 'Apply over lipstick or alone for shine'
  },
  {
    name: 'Nude Lip Liner',
    price: 500,
    description: 'Precision lip liner for perfect definition',
    images: ['/assets/images/nude-lip-liner.jpg'],
    category: 'Lips',
    countInStock: 35,
    rating: 4.2,
    numReviews: 10,
    isFeatured: false,
    isNew: false,
    ingredients: 'Beeswax, Carnauba Wax, Pigments',
    howToUse: 'Outline lips before applying lipstick'
  },

  // SKINCARE
  {
    name: 'Gentle Cleanser',
    price: 1400,
    description: 'Mild cleanser for daily face washing',
    images: ['/assets/images/gentle-cleanser.jpg'],
    category: 'Skincare',
    countInStock: 50,
    rating: 4.6,
    numReviews: 22,
    isFeatured: false,
    isNew: false,
    ingredients: 'Water, Glycerin, Aloe Vera',
    howToUse: 'Massage onto wet face and rinse thoroughly'
  },
  {
    name: 'Hydrating Toner',
    price: 1900,
    description: 'Refreshing toner that hydrates and balances skin',
    images: ['https://tse2.mm.bing.net/th/id/OIP.eywc2xW7HOLJzVcZfEvvKQHaHa?pid=Api&P=0&h=180'],
    category: 'Skincare',
    countInStock: 40,
    rating: 4.9,
    numReviews: 32,
    isFeatured: true,
    isNew: false,
    ingredients: 'Hyaluronic Acid, Aloe Vera, Green Tea',
    howToUse: 'Apply with cotton pad after cleansing'
  },
  {
    name: 'Daily Moisturizer',
    price: 1600,
    description: 'Lightweight moisturizer for all skin types',
    images: ['https://images.unsplash.com/photo-1570194065650-d99fb4abbd90?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    category: 'Skincare',
    countInStock: 45,
    rating: 4.7,
    numReviews: 25,
    isFeatured: false,
    isNew: false,
    ingredients: 'Water, Glycerin, Shea Butter',
    howToUse: 'Apply morning and evening to clean skin'
  },
  {
    name: 'Glow Serum',
    price: 2500,
    description: 'Vitamin C serum for radiant skin',
    images: ['/assets/images/glow-serum.jpg', 'https://images.unsplash.com/photo-1556228578-8d89a1bbc29e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    category: 'Skincare',
    countInStock: 20,
    rating: 4.9,
    numReviews: 28,
    isFeatured: true,
    isNew: false,
    ingredients: 'Vitamin C, Hyaluronic Acid, Vitamin E',
    howToUse: 'Apply morning and evening after cleansing'
  },
  {
    name: 'SPF 50 Sunscreen',
    price: 1800,
    description: 'Broad spectrum protection for daily use',
    images: ['/assets/images/spf-50-sunscreen.jpg'],
    category: 'Skincare',
    countInStock: 30,
    rating: 4.8,
    numReviews: 20,
    isFeatured: false,
    isNew: true,
    ingredients: 'Zinc Oxide, Titanium Dioxide, Vitamin E',
    howToUse: 'Apply generously 15 minutes before sun exposure'
  },
  {
    name: 'Overnight Mask',
    price: 2200,
    description: 'Intensive overnight treatment mask',
    images: ['https://images.unsplash.com/photo-1567721913486-6585f069b332?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'],
    category: 'Skincare',
    countInStock: 25,
    rating: 4.5,
    numReviews: 18,
    isFeatured: false,
    isNew: false,
    ingredients: 'Hyaluronic Acid, Vitamin E, Shea Butter',
    howToUse: 'Apply thick layer at night, rinse in morning'
  },




];

const users = [
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
    isAdmin: false
  },
  {
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
    isAdmin: false
  },
  {
    name: 'Keerthana',
    email: 'keerthana@gmail.com',
    password: '$2a$10$jJ49rMWUgU8xmGufOJgNVe1zpKLtNO0V.L.viVEoPzJNxzqkHNeaC', // 576121Kk
    isAdmin: true
  }
];

const bookings = [
  {
    service: {
      name: 'Hair Cut & Styling',
      price: 1500,
      duration: '1 hour',
      description: 'Professional haircut and styling service'
    },
    date: new Date('2024-02-15'),
    time: '10:00 AM',
    status: 'confirmed',
    notes: 'Please bring reference photos',
    contactInfo: {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+91 9876543210'
    }
  },
  {
    service: {
      name: 'Facial Treatment',
      price: 2500,
      duration: '1.5 hours',
      description: 'Complete facial treatment for glowing skin'
    },
    date: new Date('2024-02-16'),
    time: '2:00 PM',
    status: 'pending',
    notes: 'Sensitive skin, please use gentle products',
    contactInfo: {
      name: 'Jane Smith',
      email: 'jane@example.com',
      phone: '+91 9876543211'
    }
  },
  {
    service: {
      name: 'Manicure & Pedicure',
      price: 1200,
      duration: '1 hour',
      description: 'Complete nail care service'
    },
    date: new Date('2024-02-17'),
    time: '11:00 AM',
    status: 'completed',
    notes: 'French tips preferred',
    contactInfo: {
      name: 'Keerthana',
      email: 'keerthana@gmail.com',
      phone: '+91 9876543212'
    }
  }
];

const orders = [
  {
    orderItems: [
      {
        name: 'Radiance Foundation',
        image: 'https://images.unsplash.com/photo-1571875257727-256c39da42af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        price: 2000,
        quantity: 1
      },
      {
        name: 'Volume Mascara',
        image: '/assets/images/volume-mascara.jpg',
        price: 850,
        quantity: 2
      }
    ],
    shippingAddress: {
      name: 'John Doe',
      line1: '123 Main St',
      line2: 'Apt 4B',
      city: 'New York',
      state: 'NY',
      zip: '10001',
      country: 'USA'
    },
    paymentMethod: 'Credit Card',
    paymentResult: {
      id: 'pay_123456789',
      status: 'COMPLETED',
      update_time: '2024-01-15T10:30:00Z',
      email_address: 'john@example.com'
    },
    itemsPrice: 3700,
    taxPrice: 370,
    shippingPrice: 100,
    totalPrice: 4170,
    isPaid: true,
    paidAt: new Date(),
    isDelivered: true,
    deliveredAt: new Date(),
    status: 'delivered'
  },
  {
    orderItems: [
      {
        name: 'Hydrating Toner',
        image: 'https://tse2.mm.bing.net/th/id/OIP.eywc2xW7HOLJzVcZfEvvKQHaHa?pid=Api&P=0&h=180',
        price: 1900,
        quantity: 1
      }
    ],
    shippingAddress: {
      name: 'Jane Smith',
      line1: '456 Oak Ave',
      line2: '',
      city: 'Los Angeles',
      state: 'CA',
      zip: '90210',
      country: 'USA'
    },
    paymentMethod: 'PayPal',
    paymentResult: {
      id: 'pay_987654321',
      status: 'COMPLETED',
      update_time: '2024-01-20T14:45:00Z',
      email_address: 'jane@example.com'
    },
    itemsPrice: 1900,
    taxPrice: 190,
    shippingPrice: 100,
    totalPrice: 2190,
    isPaid: true,
    paidAt: new Date(),
    isDelivered: false,
    status: 'shipped'
  }
];

const testimonials = [
  {
    name: 'Aryan',
    message: 'Absolutely love the products! The quality is outstanding and the customer service is top-notch.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    isActive: true
  },
  {
    name: 'ADI',
    message: 'Great selection of makeup and skincare. Fast shipping and excellent packaging.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    isActive: true
  },
  {
    name: 'Anargya',
    message: 'The products exceeded my expectations. Will definitely be ordering again!',
    rating: 4,
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    isActive: true
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Product.deleteMany();
    await User.deleteMany();
    await Booking.deleteMany();
    await Order.deleteMany();
    await Testimonial.deleteMany();

    console.log('🧹 Cleared existing data');

    // Seed products
    const createdProducts = await Product.insertMany(products);
    console.log('✅ Products seeded successfully');

    // Seed users
    const createdUsers = await User.insertMany(users);
    console.log('✅ Users seeded successfully');

    // Seed bookings with user references
    const bookingsWithUsers = bookings.map((booking, index) => ({
      ...booking,
      user: createdUsers[index % createdUsers.length]._id
    }));
    await Booking.insertMany(bookingsWithUsers);
    console.log('✅ Bookings seeded successfully');

    // Seed orders with user and product references
    const ordersWithRefs = orders.map(order => ({
      ...order,
      user: createdUsers[0]._id,
      orderItems: order.orderItems.map(item => ({
        ...item,
        product: createdProducts.find(p => p.name === item.name)._id
      }))
    }));
    await Order.insertMany(ordersWithRefs);
    console.log('✅ Orders seeded successfully');

    // Seed testimonials
    const createdTestimonials = await Testimonial.insertMany(testimonials);
    console.log('✅ Testimonials seeded successfully');

    console.log('🎉 All data seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
