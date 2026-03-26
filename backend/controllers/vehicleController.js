const Vehicle = require('../models/Vehicle');

exports.getVehicles = async (req, res) => {
    try {
        const vehicles = await Vehicle.find();
        res.json(vehicles);
    } catch (err) {
        res.status(500).json({ error: 'Server error fetching vehicles' });
    }
};

exports.addVehicle = async (req, res) => {
    const { name, type, price, seats, transmission, fuel, image } = req.body;
    try {
        const vehicle = new Vehicle({ name, type, price, seats, transmission, fuel, image });
        await vehicle.save();
        res.json({ message: 'Vehicle added successfully!', vehicle });
    } catch (err) {
        res.status(500).json({ error: 'Server error saving vehicle' });
    }
};

exports.deleteVehicle = async (req, res) => {
    try {
        await Vehicle.findByIdAndDelete(req.params.id);
        res.json({ message: 'Vehicle successfully deleted from DB' });
    } catch (err) {
        res.status(500).json({ error: 'Server error deleting vehicle' });
    }
};
