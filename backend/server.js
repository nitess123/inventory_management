const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();

app.use(cors());
app.use(express.json());

// ======================
// DATABASE CONNECTION
// ======================
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "SIMS"
});

db.connect((err) => {
    if (err) {
        console.log("Database connection failed");
        console.log(err);
    } else {
        console.log("Connected to SIMS Database");
    }
});

// ======================
// USER AUTHENTICATION
// ======================

// REGISTER
app.post("/register", async (req, res) => {

    const { username, password } = req.body;

    try {

        // CHECK USERNAME
        const checkSql = `
            SELECT * FROM users
            WHERE username = ?
        `;

        db.query(checkSql, [username], async (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            // USER EXISTS
            if (result.length > 0) {
                return res.json({
                    message: "Username already exists"
                });
            }

            // HASH PASSWORD
            const hashedPassword = await bcrypt.hash(password, 10);

            // INSERT USER
            const insertSql = `
                INSERT INTO users(username, password)
                VALUES (?, ?)
            `;

            db.query(
                insertSql,
                [username, hashedPassword],
                (err2, result2) => {

                    if (err2) {
                        return res.status(500).json(err2);
                    }

                    res.json({
                        message: "Account Created Successfully"
                    });
                }
            );

        });

    } catch (error) {
        console.log(error);
    }

});

// LOGIN
app.post("/login", (req, res) => {

    const { username, password } = req.body;

    const sql = `
        SELECT * FROM users
        WHERE username = ?
    `;

    db.query(sql, [username], async (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        // USER NOT FOUND
        if (result.length === 0) {
            return res.json({
                message: "User not found"
            });
        }

        const user = result[0];

        // PASSWORD CHECK
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.json({
                message: "Incorrect password"
            });
        }

        // TOKEN
        const token = jwt.sign(
            {
                id: user.id,
                username: user.username
            },
            "secretkey",
            {
                expiresIn: "1d"
            }
        );

        res.json({
            message: "Login Success",
            token,
            user: {
                id: user.id,
                username: user.username
            }
        });

    });

});

// ======================
// SPARE PARTS (GET + POST)
// ======================

// GET ALL SPARE PARTS
app.get("/spareparts", (req, res) => {

    const sql = `
        SELECT * FROM SparePart
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);

    });

});

// INSERT SPARE PART
app.post("/spareparts", (req, res) => {

    const {
        Name,
        Category,
        Quantity,
        UnitPrice,
        TotalPrice
    } = req.body;

    const sql = `
        INSERT INTO SparePart
        (Name, Category, Quantity, UnitPrice, TotalPrice)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [Name, Category, Quantity, UnitPrice, TotalPrice],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Spare Part Added Successfully"
            });

        }
    );

});

// ======================
// STOCK IN
// ======================

// GET STOCK IN
app.get("/stockin", (req, res) => {

    const sql = `
        SELECT StockIn.*, SparePart.Name
        FROM StockIn
        INNER JOIN SparePart
        ON StockIn.SparePartID = SparePart.SparePartID
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);

    });

});

// INSERT STOCK IN
app.post("/stockin", (req, res) => {

    const {
        SparePartID,
        StockInQuantity,
        StockInDate
    } = req.body;

    const insertSql = `
        INSERT INTO StockIn
        (SparePartID, StockInQuantity, StockInDate)
        VALUES (?, ?, ?)
    `;

    db.query(
        insertSql,
        [SparePartID, StockInQuantity, StockInDate],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            // GET CURRENT STOCK
            const getSql = `
                SELECT Quantity, UnitPrice
                FROM SparePart
                WHERE SparePartID = ?
            `;

            db.query(
                getSql,
                [SparePartID],
                (err2, data) => {

                    if (err2) {
                        return res.status(500).json(err2);
                    }

                    const currentQty = data[0].Quantity;
                    const unitPrice = data[0].UnitPrice;

                    const newQty =
                        currentQty + Number(StockInQuantity);

                    const newTotalPrice =
                        newQty * unitPrice;

                    // UPDATE SPARE PART
                    const updateSql = `
                        UPDATE SparePart
                        SET Quantity = ?, TotalPrice = ?
                        WHERE SparePartID = ?
                    `;

                    db.query(
                        updateSql,
                        [newQty, newTotalPrice, SparePartID]
                    );

                    res.json({
                        message: "Stock In Added Successfully"
                    });

                }
            );

        }
    );

});

// ======================
// STOCK OUT CRUD
// ======================

// GET ALL STOCK OUT
app.get("/stockout", (req, res) => {

    const sql = `
        SELECT StockOut.*, SparePart.Name
        FROM StockOut
        INNER JOIN SparePart
        ON StockOut.SparePartID = SparePart.SparePartID
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);

    });

});

// GET ONE STOCK OUT
app.get("/stockout/:id", (req, res) => {

    const sql = `
        SELECT * FROM StockOut
        WHERE StockOutID = ?
    `;

    db.query(sql, [req.params.id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);

    });

});

// INSERT STOCK OUT
app.post("/stockout", (req, res) => {

    const {
        SparePartID,
        StockOutQuantity,
        StockOutUnitPrice,
        StockOutTotalPrice,
        StockOutDate
    } = req.body;

    // CHECK AVAILABLE STOCK
    const checkSql = `
        SELECT Quantity
        FROM SparePart
        WHERE SparePartID = ?
    `;

    db.query(checkSql, [SparePartID], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        const availableQty = result[0].Quantity;

        // VALIDATION
        if (Number(StockOutQuantity) > availableQty) {

            return res.json({
                message:
                    `ntabirimo ahubwo harimo ${availableQty}`
            });

        }

        // INSERT STOCK OUT
        const insertSql = `
            INSERT INTO StockOut
            (
                SparePartID,
                StockOutQuantity,
                StockOutUnitPrice,
                StockOutTotalPrice,
                StockOutDate
            )
            VALUES (?, ?, ?, ?, ?)
        `;

        db.query(
            insertSql,
            [
                SparePartID,
                StockOutQuantity,
                StockOutUnitPrice,
                StockOutTotalPrice,
                StockOutDate
            ],
            (err2, result2) => {

                if (err2) {
                    return res.status(500).json(err2);
                }

                // REDUCE STOCK
                const updateSql = `
                    UPDATE SparePart
                    SET Quantity = Quantity - ?
                    WHERE SparePartID = ?
                `;

                db.query(
                    updateSql,
                    [StockOutQuantity, SparePartID]
                );

                res.json({
                    message:
                        "Stock Out Added Successfully"
                });

            }
        );

    });

});

// UPDATE STOCK OUT
app.put("/stockout/:id", (req, res) => {

    const {
        SparePartID,
        StockOutQuantity,
        StockOutUnitPrice,
        StockOutTotalPrice,
        StockOutDate
    } = req.body;

    const sql = `
        UPDATE StockOut
        SET
            SparePartID = ?,
            StockOutQuantity = ?,
            StockOutUnitPrice = ?,
            StockOutTotalPrice = ?,
            StockOutDate = ?
        WHERE StockOutID = ?
    `;

    db.query(
        sql,
        [
            SparePartID,
            StockOutQuantity,
            StockOutUnitPrice,
            StockOutTotalPrice,
            StockOutDate,
            req.params.id
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message:
                    "Stock Out Updated Successfully"
            });

        }
    );

});

// DELETE STOCK OUT
app.delete("/stockout/:id", (req, res) => {

    const sql = `
        DELETE FROM StockOut
        WHERE StockOutID = ?
    `;

    db.query(sql, [req.params.id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message:
                "Stock Out Deleted Successfully"
        });

    });

});

// ======================
// SERVER
// ======================
app.listen(5000, () => {
    console.log(
        "Server running on http://localhost:5000"
    );
});