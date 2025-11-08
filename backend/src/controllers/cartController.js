import CartItem from "../models/CartItem.js";

// ✅ Add to cart
export const addToCart = async (req, res, next) => {
  try {
    const { productId, qty } = req.body;
    const userId = req.user.id;

    const existing = await CartItem.findOne({ user: userId, product: productId });

    if (existing) {
      existing.qty += qty;
      await existing.save();
      return res.json({ message: "Quantity updated", item: existing });
    }

    const item = await CartItem.create({ user: userId, product: productId, qty });
    res.status(201).json({ message: "Item added to cart", item });

  } catch (err) {
    next(err);
  }
};

// ✅ Remove item
export const removeFromCart = async (req, res, next) => {
  try {
    const itemId = req.params.id;
    const userId = req.user.id;

    await CartItem.findOneAndDelete({ _id: itemId, user: userId });

    res.json({ message: "Item removed from cart" });

  } catch (err) {
    next(err);
  }
};

// ✅ Get cart + total
export const getCart = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const items = await CartItem.find({ user: userId }).populate("product");

    const cartItems = items.map((item) => ({
      id: item._id,
      name: item.product.name,
      price: item.product.price,
      image: item.product.image,
      qty: item.qty,
      subtotal: item.qty * item.product.price,
    }));

    const total = cartItems.reduce((sum, item) => sum + item.subtotal, 0);

    res.json({ cartItems, total });

  } catch (err) {
    next(err);
  }
};

// ✅ Update quantity
export const updateCartItem = async (req, res, next) => {
  try {
    const itemId = req.params.id;
    const { qty } = req.body;
    const userId = req.user.id;

    const item = await CartItem.findOne({ _id: itemId, user: userId }).populate("product");

    if (!item) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    item.qty = qty;
    await item.save();

    res.json({
      message: "Cart item updated",
      item: {
        id: item._id,
        name: item.product.name,
        price: item.product.price,
        image: item.product.image,
        qty: item.qty,
        subtotal: item.qty * item.product.price,
      },
    });
  } catch (err) {
    next(err);
  }
};
