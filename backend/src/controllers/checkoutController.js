import CartItem from "../models/CartItem.js";
import Order from "../models/Order.js";

export const checkout = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const items = await CartItem.find({ user: userId }).populate("product");
    if (!items.length) return res.status(400).json({ message: "Cart is empty" });

    const mappedItems = items.map((item) => ({
      product: item.product._id,
      qty: item.qty,
      price: item.product.price,
      subtotal: item.qty * item.product.price,
    }));

    const total = mappedItems.reduce((sum, item) => sum + item.subtotal, 0);

    const order = await Order.create({
      user: userId,
      items: mappedItems,
      total,
      address: req.body.address,
      paymentStatus: "paid", // mock payment
    });

    await CartItem.deleteMany({ user: userId });

    res.json({
      message: "Checkout successful",
      orderId: order._id,
      total,
      date: order.createdAt,
    });
  } catch (err) {
    next(err);
  }
};
