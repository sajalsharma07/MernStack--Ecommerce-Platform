const Order = require('../models/Order');
const Product = require('../models/Product');

// POST /api/orders  (checkout)
async function createOrder(req, res, next) {
  try {
    const { items, shippingAddress } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'No order items provided' });
    }
    if (!shippingAddress) {
      return res.status(400).json({ error: 'Shipping address is required' });
    }

    // Re-price items server-side from the DB — never trust client-sent prices
    const productIds = items.map(i => i.product);
    const dbProducts = await Product.find({ _id: { $in: productIds } });

    const orderItems = items.map(item => {
      const dbProduct = dbProducts.find(p => p._id.toString() === item.product);
      if (!dbProduct) {
        throw Object.assign(new Error(`Product ${item.product} not found`), { statusCode: 400 });
      }
      if (dbProduct.stock < item.qty) {
        throw Object.assign(
          new Error(`Not enough stock for "${dbProduct.name}" (only ${dbProduct.stock} left)`),
          { statusCode: 400 }
        );
      }
      return {
        product: dbProduct._id,
        name: dbProduct.name,
        image: dbProduct.image,
        price: dbProduct.price,
        qty: item.qty
      };
    });

    const itemsPrice = orderItems.reduce((sum, i) => sum + i.price * i.qty, 0);
    const shippingPrice = itemsPrice > 1999 ? 0 : 99;
    const taxPrice = Math.round(itemsPrice * 0.18); // GST
    const totalPrice = itemsPrice + shippingPrice + taxPrice;

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      shippingAddress,
      itemsPrice,
      shippingPrice,
      taxPrice,
      totalPrice
    });

    // Decrement stock
    await Promise.all(
      orderItems.map(i => Product.findByIdAndUpdate(i.product, { $inc: { stock: -i.qty } }))
    );

    res.status(201).json({ data: order });
  } catch (err) {
    next(err);
  }
}

// GET /api/orders/myorders
async function getMyOrders(req, res, next) {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ count: orders.length, data: orders });
  } catch (err) {
    next(err);
  }
}

// GET /api/orders/:id
async function getOrderById(req, res, next) {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Not authorized to view this order' });
    }
    res.json({ data: order });
  } catch (err) {
    next(err);
  }
}

module.exports = { createOrder, getMyOrders, getOrderById };
