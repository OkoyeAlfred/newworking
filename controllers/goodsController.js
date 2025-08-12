const { v4: uuid } = require('uuid');
let { goodsDB, writeToDB } = require('../database/goodsDB');

//function to calculate total price & availability
const processGood = (storeName, goods, unitPrice, quantity) => {
    let qtyNum = Number(quantity);
    let priceNum = Number(unitPrice);

    // If quantity is NaN, make it 0
    if (isNaN(qtyNum)) {
        qtyNum = 0;
    }
    if (isNaN(priceNum)) {
        priceNum = 0;
    }
    let isAvailable = false;
    let totalPrice = "0.00";
    if (qtyNum > 0) {
        isAvailable = true;
        let calcPrice = qtyNum * priceNum;
        totalPrice = calcPrice.toFixed(2);
    }

    return {
        storeName,
        goods,
        unitPrice: priceNum.toFixed(2),
        quantity, 
        totalPrice,
        isAvailable
    };
};

// CREATE a new good
const createGood = (req, res) => {
    const { storeName, goods, unitPrice, quantity } = req.body;

    if (!storeName || !goods || !unitPrice || !quantity) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const newGood = {
        id: uuid(),
        ...processGood(storeName, goods, unitPrice, quantity)
    };

    goodsDB.push(newGood);
    writeToDB(goodsDB);

    res.status(201).json(newGood);
};

// READ all goods
const getAllGoods = (req, res) => {
    res.status(200).json(goodsDB);
};

// READ one good by ID
const getGoodById = (req, res) => {
    const { id } = req.params;
    const good = goodsDB.find((e) => e.id === id);

    if (!good) {
        return res.status(404).json({ message: 'Good not found' });
    }

    res.status(200).json(good);
};

// UPDATE a good
const updateGood = (req, res) => {
    const { id } = req.params;
    const index = goodsDB.findIndex((g) => g.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'Good not found' });
    }

    // Merge old data with new data
    const oldGood = goodsDB[index];
    const updatedData = {
        storeName: req.body.storeName || oldGood.storeName,
        goods: req.body.goods || oldGood.goods,
        unitPrice: req.body.unitPrice || oldGood.unitPrice,
        quantity: req.body.quantity || oldGood.quantity
    };

    const updatedGood = {
        id,
        ...processGood(
            updatedData.storeName,
            updatedData.goods,
            updatedData.unitPrice,
            updatedData.quantity
        )
    };

    goodsDB[index] = updatedGood;
    writeToDB(goodsDB);

    res.status(200).json(updatedGood);
};

// DELETE a good
const deleteGood = (req, res) => {
    const { id } = req.params;
    const newDB = goodsDB.filter((g) => g.id !== id);

    if (newDB.length === goodsDB.length) {
        return res.status(404).json({ message: 'Good not found' });
    }

    goodsDB = newDB;
    writeToDB(goodsDB);

    res.status(200).json({ message: 'Good deleted successfully' });
};

module.exports = {
    createGood,
    getAllGoods,
    getGoodById,
    updateGood,
    deleteGood
};
