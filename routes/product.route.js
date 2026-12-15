const express = require("express");
const pool = require("../config/database");
const router = express.Router();



router.get("/products", async (req, res) => {
    try {
        const [rows] = await pool.query(
            "SELECT * FROM `product`"
        );

        res.json(rows);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Database error"
        });
    }
});

router.get("/products/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        const [rows] = await pool.query(
            "SELECT * FROM product WHERE id = ?",
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json(rows[0]);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Database error"
        });
    }
});

router.post("/create-product", async (req, res) => {
    try {
        const { name, cost, price, image } = req.body;

        const [result] = await pool.query(
            "INSERT INTO product (name, cost, price, image) VALUES (?, ?, ?, ?)",
            [name, cost, price, image]
        );

        res.status(201).json({
            id: result.insertId,
            name: name,
            cost: cost,
            price: price,
            image: image,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Database error"
        });
    }
});

router.put("/update-product", async (req, res) => {
    try {
        const {id, name, cost, price, image } = req.body;

        const [result] = await pool.query(
            "UPDATE product SET name = ?, cost = ?, price = ?, image=? WHERE id = ?",
            [name, cost, price, image, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json({
            message: "Product updated",
            id: id,
            name: name,
            cost: cost,
            price: price,
            image: image
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Database error"
        });
    }
});

router.delete("/delete-product", async (req, res) => {
    try {
        const { id } = req.body;

        const [result] = await pool.query(
            "DELETE FROM product WHERE id = ?",
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json({
            message: "Product Deleted",
            id: id
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Database error"
        });
    }
});


module.exports = router;