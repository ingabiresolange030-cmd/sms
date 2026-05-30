const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const session = require("express-session");

const app = express();

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));

app.use(express.json());

// SESSION CONFIG
app.use(session({
  secret: "mySecretKey123",
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60 // 1 hour
  }
}));

const conn = require("./db");


// ================= REGISTER =================
app.post("/register", async (req, res) => {

  const { username, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = "INSERT INTO users (username, password) VALUES (?, ?)";

  conn.query(sql, [username, hashedPassword], (err) => {

    if (err) return res.json({ success: false });

    res.json({
      success: true,
      message: "Account created"
    });
  });
});


// ================= LOGIN =================
app.post("/login", (req, res) => {

  const { username, password } = req.body;

  const sql = "SELECT * FROM users WHERE username = ?";

  conn.query(sql, [username], async (err, result) => {

    if (err) {
      console.log(err);
      return res.json({ success: false, message: "DB error" });
    }

    if (result.length === 0) {
      return res.json({
        success: false,
        message: "User not found"
      });
    }

    const user = result[0];

    try {

      const match = await bcrypt.compare(password, user.password);

      console.log("MATCH:", match);

      if (!match) {
        return res.json({
          success: false,
          message: "Wrong password"
        });
      }

      req.session.user = {
        id: user.userid,
        username: user.username
      };

      return res.json({
        success: true,
        user: req.session.user
      });

    } catch (error) {
      console.log(error);
      return res.json({
        success: false,
        message: "Error comparing password"
      });
    }
  });
});


// ================= GET SESSION =================
app.get("/me", (req, res) => {

  if (req.session.user) {
    res.json({
      loggedIn: true,
      user: req.session.user
    });
  } else {
    res.json({
      loggedIn: false
    });
  }
});


// ================= LOGOUT =================
app.post("/logout", (req, res) => {

  req.session.destroy(() => {
    res.json({ success: true, message: "Logged out" });
  });

});


// START SERVER
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
// ================= GET ALL PRODUCTS =================
app.get("/products", (req, res) => {
  conn.query("SELECT * FROM product", (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});

// ================= INSERT PRODUCT =================
app.post("/products", (req, res) => {
  const {
    productName,
    category,
    quantityInStock,
    unitPrice,
    supplierName,
    dateReceived
  } = req.body;

  const sql = `
    INSERT INTO product 
    (productName, category, quantityInStock, unitPrice, supplierName, dateReceived)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  conn.query(sql,
    [productName, category, quantityInStock, unitPrice, supplierName, dateReceived],
    (err) => {
      if (err) return res.json(err);
      res.json({ message: "Product added" });
    }
  );
});

// ================= UPDATE PRODUCT =================
app.put("/products/:id", (req, res) => {

  const id = req.params.id;

  const {
    productName,
    category,
    quantityInStock,
    unitPrice,
    supplierName,
    dateReceived
  } = req.body;

  const sql = `
    UPDATE product SET
    productName=?, category=?, quantityInStock=?,
    unitPrice=?, supplierName=?, dateReceived=?
    WHERE productCode=?
  `;

  conn.query(sql,
    [productName, category, quantityInStock, unitPrice, supplierName, dateReceived, id],
    (err) => {
      if (err) return res.json(err);
      res.json({ message: "Product updated" });
    }
  );
});

// ================= DELETE PRODUCT =================
app.delete("/products/:id", (req, res) => {

  const id = req.params.id;

  conn.query("DELETE FROM product WHERE productCode=?", [id], (err) => {
    if (err) return res.json(err);
    res.json({ message: "Product deleted" });
  });
});
app.get("/warehouses", (req, res) => {
  conn.query("SELECT * FROM warehouse", (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});
app.post("/warehouses", (req, res) => {

  const { warehouseName, warehouseLocation } = req.body;

  const sql = `
    INSERT INTO warehouse (warehouseName, warehouseLocation)
    VALUES (?, ?)
  `;

  conn.query(sql, [warehouseName, warehouseLocation], (err) => {
    if (err) return res.json(err);
    res.json({ message: "Warehouse added" });
  });
});
app.put("/warehouses/:id", (req, res) => {

  const id = req.params.id;
  const { warehouseName, warehouseLocation } = req.body;

  const sql = `
    UPDATE warehouse 
    SET warehouseName=?, warehouseLocation=?
    WHERE warehouseCode=?
  `;

  conn.query(sql, [warehouseName, warehouseLocation, id], (err) => {
    if (err) return res.json(err);
    res.json({ message: "Warehouse updated" });
  });
});
app.delete("/warehouses/:id", (req, res) => {

  conn.query(
    "DELETE FROM warehouse WHERE warehouseCode=?",
    [req.params.id],
    (err) => {
      if (err) return res.json(err);
      res.json({ message: "Warehouse deleted" });
    }
  );
});
app.get("/transactions", (req, res) => {
  conn.query("SELECT * FROM stocktransaction", (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});
app.post("/transactions", (req, res) => {

  const {
    productCode,
    warehouseCode,
    transactionDate,
    quantityMoved,
    transactionType
  } = req.body;

  const sql = `
    INSERT INTO stocktransaction
    (productCode, warehouseCode, transactionDate, quantityMoved, transactionType)
    VALUES (?, ?, ?, ?, ?)
  `;

  conn.query(sql,
    [productCode, warehouseCode, transactionDate, quantityMoved, transactionType],
    (err) => {
      if (err) return res.json(err);
      res.json({ message: "Transaction added" });
    }
  );
});
app.put("/transactions/:id", (req, res) => {

  const id = req.params.id;

  const {
    productCode,
    warehouseCode,
    transactionDate,
    quantityMoved,
    transactionType
  } = req.body;

  const sql = `
    UPDATE stocktransaction SET
    productCode=?, warehouseCode=?, transactionDate=?,
    quantityMoved=?, transactionType=?
    WHERE transactionID=?
  `;

  conn.query(sql,
    [productCode, warehouseCode, transactionDate, quantityMoved, transactionType, id],
    (err) => {
      if (err) return res.json(err);
      res.json({ message: "Updated successfully" });
    }
  );
});
app.delete("/transactions/:id", (req, res) => {

  conn.query(
    "DELETE FROM stocktransaction WHERE transactionID=?",
    [req.params.id],
    (err) => {
      if (err) return res.json(err);
      res.json({ message: "Deleted successfully" });
    }
  );
});

    app.get("/report", (req, res) => {

  const sql = `
    SELECT 
      t.transactionID,
      t.transactionDate,
      t.quantityMoved,
      t.transactionType,

      p.productName,
      p.category,
      p.unitPrice,

      w.warehouseName

    FROM stocktransaction t
    JOIN product p ON t.productCode = p.productCode
    JOIN warehouse w ON t.warehouseCode = w.warehouseCode
  `;

  conn.query(sql, (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});
