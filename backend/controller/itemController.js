const itemTable = require("../models/itemModel");
const getItemsData = async (req, res) => {
  try {
    const itemsData = await itemTable.findAll();
    if (!itemsData) {
      res.status(400).send("No data found");
    }
    res.status(200).json(itemsData);
  } catch (error) {
    console.log(error);

    res.status(500).send(error);
  }
};
const addItemData = async (req, res) => {
  try {
    console.log("addITemClled");
    const { item, desc, price, quantity } = req.body;
    const itemData = await itemTable.create({
      item: item,
      desc: desc,
      price: price,
      quantity: quantity,
    });

    res.status(201).send(itemData);
  } catch (error) {
    console.log(error);
    res.status(500).json({ err: error.message });
  }
};
const updateQuantity = async (req, res) => {
  try {
    const { id } = req.params;
    const { item, desc, price, quantity } = req.body;
    await itemTable.update(
      {
        item: item,
        desc: desc,
        price: price,
        quantity: quantity,
      },
      {
        where: {
          id: id,
        },
      }
    );
    const updatedItem = await itemTable.findByPk(parseInt(id));
    console.log(updatedItem);
    res.status(200).json(updatedItem);
  } catch (error) {
    res.status(500).json({ err: error.message });
  }
};
const getItemDataById = async (req, res) => {
  try {
    const { id } = req.params;
    const itemById = await itemTable.findByPk(id);
    if (!itemById) {
      res.status(404).send("item not found");
    }

    res.status(200).json(itemById);
  } catch (err) {
    console.log(err);
    res.status(500).json({ err: err.message });
  }
};
module.exports = {
  addItemData,
  getItemsData,
  getItemDataById,
  updateQuantity,
};
