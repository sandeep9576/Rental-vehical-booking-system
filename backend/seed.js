const mongoose = require('mongoose');
const Vehicle = require('./models/Vehicle');

const MONGO_URI = 'mongodb://127.0.0.1:27017/vehiclebooking';

const seedVehicles = [
  { name: 'Tesla Model S', type: 'Electric Sedan', price: '10,000', seats: 5, transmission: 'Auto', fuel: 'Electric', image: 'https://upload.wikimedia.org/wikipedia/commons/1/14/2018_Tesla_Model_S_75D.jpg' },
  { name: 'BMW M4 Competition', type: 'Sports Coupe', price: '12,000', seats: 4, transmission: 'Auto', fuel: 'Petrol', image: '/images/bmw.png' },
  { name: 'Range Rover Sport', type: 'Luxury SUV', price: '15,000', seats: 7, transmission: 'Auto', fuel: 'Diesel', image: '/images/range_rover.png' },
  { name: 'Toyota Fortuner', type: 'Premium SUV', price: '6,000', seats: 7, transmission: 'Auto', fuel: 'Diesel', image: '/images/fortuner.png' },
  { name: 'Toyota Innova Crysta', type: 'MUV', price: '4,500', seats: 7, transmission: 'Manual', fuel: 'Diesel', image: '/images/innova.png' },
  { name: 'Suzuki Swift', type: 'Hatchback', price: '2,000', seats: 5, transmission: 'Manual', fuel: 'Petrol', image: '/images/swift.png' },
  
  // High quality realistic image mapping based on car type classes.
  { name: 'Hyundai Creta', type: 'Compact SUV', price: '3,000', seats: 5, transmission: 'Auto', fuel: 'Diesel', image: '/images/fortuner.png' },
  { name: 'Honda City', type: 'Sedan', price: '2,500', seats: 5, transmission: 'Manual', fuel: 'Petrol', image: '/images/bmw.png' },
  { name: 'Tata Nexon', type: 'Compact SUV', price: '2,200', seats: 5, transmission: 'Manual', fuel: 'Petrol', image: '/images/fortuner.png' },
  { name: 'Mahindra Thar', type: 'Off-Road SUV', price: '4,000', seats: 4, transmission: 'Manual', fuel: 'Diesel', image: '/images/range_rover.png' },
  { name: 'Kia Seltos', type: 'SUV', price: '3,200', seats: 5, transmission: 'Auto', fuel: 'Petrol', image: '/images/fortuner.png' },
  { name: 'MG Hector', type: 'SUV', price: '3,500', seats: 5, transmission: 'Auto', fuel: 'Diesel', image: '/images/range_rover.png' },
  { name: 'Audi A4', type: 'Luxury Sedan', price: '8,000', seats: 5, transmission: 'Auto', fuel: 'Petrol', image: '/images/bmw.png' },
  { name: 'Mercedes-Benz C-Class', type: 'Luxury Sedan', price: '9,000', seats: 5, transmission: 'Auto', fuel: 'Petrol', image: '/images/bmw.png' },
  { name: 'BMW X1', type: 'Compact Luxury SUV', price: '8,500', seats: 5, transmission: 'Auto', fuel: 'Petrol', image: '/images/range_rover.png' },
  { name: 'Volkswagen Polo', type: 'Hatchback', price: '1,800', seats: 5, transmission: 'Manual', fuel: 'Petrol', image: '/images/swift.png' },
  { name: 'Volvo XC90', type: 'Luxury SUV', price: '14,000', seats: 7, transmission: 'Auto', fuel: 'Hybrid', image: '/images/range_rover.png' },
  { name: 'Porsche Macan', type: 'Sports SUV', price: '16,000', seats: 5, transmission: 'Auto', fuel: 'Petrol', image: '/images/range_rover.png' },
  { name: 'Hyundai i20', type: 'Premium Hatchback', price: '2,100', seats: 5, transmission: 'Manual', fuel: 'Petrol', image: '/images/swift.png' },
  { name: 'Renault Duster', type: 'SUV', price: '2,600', seats: 5, transmission: 'Manual', fuel: 'Diesel', image: '/images/fortuner.png' },
  { name: 'Maruti Suzuki Ertiga', type: 'MUV', price: '3,000', seats: 7, transmission: 'Manual', fuel: 'Petrol', image: '/images/innova.png' }
];

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('Connected to MongoDB locally');
    await Vehicle.deleteMany({});
    await Vehicle.insertMany(seedVehicles);
    console.log('Successfully seeded database with 21 vehicles mapped to local reliable images.');
    process.exit(0);
  })
  .catch((err) => {
    console.error('Failed to seed:', err);
    process.exit(1);
  });
