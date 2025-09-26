document.addEventListener("DOMContentLoaded", async () => {
  try {
    const res = await axios.get("http://localhost:3000/item");
    for (let i = 0; i < res.data.length; i++) {
      displayItemsOnScreen(res.data[i]);
    }
  } catch (err) {
    console.log(err);
  }
});

async function handleFormSubmit(event) {
  try {
    event.preventDefault();
    console.log("handle form subnmit called");
    const itemDetails = {
      item: event.target.item.value,
      desc: event.target.desc.value,
      price: event.target.price.value,
      quantity: event.target.quantity.value,
    };
    console.log(itemDetails);
    const response = await axios.post(
      "http://localhost:3000/item",
      itemDetails
    );
    console.log(response);
    displayItemsOnScreen(response.data);
    event.target.reset();
  } catch (err) {
    console.log(err);
  }
}

function displayItemsOnScreen(itemDetails) {
  const itemList = document.createElement("li");
  itemList.dataset.id = itemDetails.id;
  const textSpan = document.createElement("span");
  textSpan.textContent = `${itemDetails.item} - ${itemDetails.desc} - ${itemDetails.price} - ${itemDetails.quantity}`;
  itemList.appendChild(textSpan);

  const Buy1 = document.createElement("button");
  Buy1.appendChild(document.createTextNode("Buy 1"));
  itemList.appendChild(Buy1);

  const Buy2 = document.createElement("button");
  Buy2.appendChild(document.createTextNode("Buy 2"));
  itemList.appendChild(Buy2);

  const Buy3 = document.createElement("button");
  Buy3.appendChild(document.createTextNode("Buy 3"));
  itemList.appendChild(Buy3);

  const itemsUlList = document.querySelector("ul");
  itemsUlList.appendChild(itemList);

  Buy1.addEventListener("click", () => {
    let value = 1;
    editBuy(itemDetails, itemList, value);
  });

  Buy2.addEventListener("click", () => {
    let value = 2;
    editBuy(itemDetails, itemList, value);
  });
  Buy3.addEventListener("click", () => {
    let value = 3;
    editBuy(itemDetails, itemList, value);
  });
}
async function editBuy(itemDetails, itemList, value) {
  const { data: itemData } = await axios.get(
    `http://localhost:3000/item/${itemList.dataset.id}`
  );

  const { quantity } = itemData;

  if (quantity < value) {
    alert("Not enough quantity");
  } else {
    let updatedQuantity = quantity - value;

    const updatedItem = {
      item: itemData.item,
      desc: itemData.desc,
      price: itemData.price,
      quantity: updatedQuantity,
    };
    console.log(updatedItem);
    const updatedItemData = await axios.put(
      `http://localhost:3000/item/${itemList.dataset.id}`,
      updatedItem
    );
    console.log(updatedItemData);

    const textSpan = itemList.querySelector("span");
    textSpan.textContent = `${updatedItemData.data.item} - ${updatedItemData.data.desc} - ${updatedItemData.data.price} - ${updatedItemData.data.quantity}`;
  }
}

// Do not touch code below
module.exports = handleFormSubmit;
