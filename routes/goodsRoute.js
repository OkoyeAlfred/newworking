const express = require('express');
const {
    createGood,
    getAllGoods,
    getGoodById,
    updateGood,
    deleteGood
} = require('../controllers/goodsController');

const router = express.Router();

router.post('/goods', createGood);        // CREATE
router.get('/goods', getAllGoods);        // READ ALL
router.get('/goods/:id', getGoodById);    // READ ONE
router.put('/goods/:id', updateGood);     // UPDATE
router.delete('/goods/:id', deleteGood);  // DELETE

module.exports = router;
