import Address from "../models/Address.js";

export const addAddress = async (req, res) => {
  const address = await Address.create({ ...req.body, user: req.user.id });
  res.status(201).json(address);
};

export const getAddresses = async (req, res) => {
  const list = await Address.find({ user: req.user.id });
  res.json(list);
};

export const deleteAddress = async (req, res) => {
  await Address.findOneAndDelete({ _id: req.params.id, user: req.user.id });
  res.json({ message: "Address deleted" });
};
