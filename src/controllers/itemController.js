const db = require('../db');

// Tambah barang
exports.createItem = (req, res) => {
  const { name, sku, stock, min_stock, location, buy_price, sell_price } =
    req.body;

  if (!name || !sku) {
    return res.status(400).json({ message: 'Name and SKU are required' });
  }

  const sql = `
    INSERT INTO items (name, sku, stock, min_stock, location, buy_price, sell_price)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(
    sql,
    [
      name,
      sku,
      stock || 0,
      min_stock || 0,
      location || null,
      buy_price || null,
      sell_price || null,
    ],
    function (err) {
      if (err) {
        if (err.message.includes('UNIQUE constraint failed')) {
          return res.status(400).json({ message: 'SKU already exists' });
        }
        return res.status(500).json({ message: 'Error creating item' });
      }

      return res.status(201).json({
        id: this.lastID,
        name,
        sku,
        stock: stock || 0,
        min_stock: min_stock || 0,
        location,
        buy_price,
        sell_price,
      });
    }
  );
};

// List semua barang
exports.getItems = (req, res) => {
  const sql = 'SELECT * FROM items';
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).json({ message: 'Error fetching items' });
    return res.json(rows);
  });
};

// Barang stok menipis
exports.getLowStock = (req, res) => {
  const sql = 'SELECT * FROM items WHERE stock <= min_stock';
  db.all(sql, [], (err, rows) => {
    if (err)
      return res
        .status(500)
        .json({ message: 'Error fetching low stock items' });
    return res.json(rows);
  });
};

// Stok masuk
exports.addStockIn = (req, res) => {
  const { item_id, qty, note } = req.body;
  if (!item_id || !qty) {
    return res.status(400).json({ message: 'item_id and qty are required' });
  }

  db.run(
    'INSERT INTO stock_in (item_id, qty, note) VALUES (?, ?, ?)',
    [item_id, qty, note || null],
    function (err) {
      if (err)
        return res.status(500).json({ message: 'Error inserting stock_in' });

      db.run(
        'UPDATE items SET stock = stock + ? WHERE id = ?',
        [qty, item_id],
        function (err2) {
          if (err2)
            return res.status(500).json({ message: 'Error updating stock' });
          return res.status(201).json({ message: 'Stock in recorded' });
        }
      );
    }
  );
};

// Stok keluar
exports.addStockOut = (req, res) => {
  const { item_id, qty, note } = req.body;
  if (!item_id || !qty) {
    return res.status(400).json({ message: 'item_id and qty are required' });
  }

  db.get('SELECT stock FROM items WHERE id = ?', [item_id], (err, row) => {
    if (err) return res.status(500).json({ message: 'Error checking stock' });
    if (!row) return res.status(404).json({ message: 'Item not found' });
    if (row.stock < qty)
      return res.status(400).json({ message: 'Not enough stock' });

    db.run(
      'INSERT INTO stock_out (item_id, qty, note) VALUES (?, ?, ?)',
      [item_id, qty, note || null],
      function (err2) {
        if (err2)
          return res.status(500).json({ message: 'Error inserting stock_out' });

        db.run(
          'UPDATE items SET stock = stock - ? WHERE id = ?',
          [qty, item_id],
          function (err3) {
            if (err3)
              return res.status(500).json({ message: 'Error updating stock' });
            return res.status(201).json({ message: 'Stock out recorded' });
          }
        );
      }
    );
  });
};
