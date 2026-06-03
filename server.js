const express = require('express');
const app = express();

const PORT = 5000;

app.use(express.urlencoded({ extended: true }));

let products = [
  { name: "Laptop", price: 50000 },
  { name: "Phone", price: 20000 },
  { name: "Headphones", price: 3000 }
];

let cart = [];

app.get('/', (req, res) => {

  let productList = products.map((product, index) => `
  <li>
    ${product.name} - ₹${product.price}

    <a href="/add-to-cart/${index}">
      🛒 Add to Cart
    </a>

    <a href="/delete-product/${index}">
      ❌ Delete
    </a>
  </li>
`).join('');
  let cartList = cart.map(item => `
    <li>${item.name} - ₹${item.price}</li>
  `).join('');

  let total = cart.reduce((sum, item) => sum + item.price, 0);

  res.send(`
    <html>
    <head>
      <title>E-Commerce Store</title>

      <style>
        body{
          background:#0f172a;
          color:white;
          font-family:Arial;
          max-width:800px;
          margin:auto;
          padding:30px;
        }

        li{
          background:#1e293b;
          padding:12px;
          margin:10px 0;
          border-radius:8px;
        }

        a{
          margin-left:15px;
        }

        input{
          padding:10px;
          margin:5px;
        }

        button{
          padding:10px;
        }
      </style>
    </head>

    <body>

      <h1>🛍 E-Commerce Store</h1>

      <h2>Products</h2>

      <ul>
        ${productList}
      </ul>

      <h2>Cart</h2>

      <ul>
        ${cartList}
      </ul>

      <h3>Total: ₹${total}</h3>

      <a href="/checkout">
        <button>Checkout</button>
      </a>

      <hr>

      <h2>Admin Panel</h2>

      <form action="/add-product" method="POST">

        <input
          type="text"
          name="name"
          placeholder="Product Name"
          required
        >

        <input
          type="number"
          name="price"
          placeholder="Price"
          required
        >

        <button type="submit">
          Add Product
        </button>

      </form>

    </body>
    </html>
  `);
});

app.get('/add-to-cart/:id', (req, res) => {
  cart.push(products[req.params.id]);
  res.redirect('/');
});

app.post('/add-product', (req, res) => {
  products.push({
    name: req.body.name,
    price: Number(req.body.price)
  });

  res.redirect('/');
});
app.get('/delete-product/:id', (req, res) => {

  products.splice(req.params.id, 1);

  res.redirect('/');

});
app.get('/checkout', (req, res) => {

  cart = [];

  res.send(`
    <h1>Order Placed Successfully ✅</h1>

    <a href="/">
      Back to Store
    </a>
  `);

});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});