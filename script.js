class Food {
  constructor(name, quantity) {
    this.name = name;
    this.quantity = quantity;
  }
}

const foods = [];

function addOrder() {
  const nameInput = document.getElementById('food-name');
  const quantityInput = document.getElementById('food-quantity');
  const message = document.getElementById('message');

  const foodName = nameInput.value;
  const foodQuantity = parseInt(quantityInput.value);

  if (!foodName || !(foodQuantity >= 1 && foodQuantity <= 10)) {
    message.innerHTML =
      'Please enter a food name and a quantity between 1 and 10!';
    return;
  }

  const food = new Food(foodName, foodQuantity);
  foods.push(food);
  message.innerHTML = `Added ${foodQuantity} orders of ${foodName} to the list!`;

  nameInput.value = '';
  quantityInput.value = '';
  reloadFoodOrder();
}

function reloadFoodOrder() {
  const foodList = document.getElementById('foodList').tBodies[0];
  foodList.innerHTML = '';

  for (const food of foods) {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${food.name}</td>
      <td>${food.quantity}</td>
    `;

    foodList.appendChild(row);
  }
}
