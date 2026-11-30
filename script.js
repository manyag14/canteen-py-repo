// The cart is an empty list at the start
var cart = [];

// Add a food item to the cart
function addToCart(name, price) {
  cart.push({ name: name, price: price });   // put the item in the list
  showCart();                                // update the screen
}

// Remove one item (index = its position in the list)
function removeFromCart(index) {
  cart.splice(index, 1);   // delete 1 item at that position
  showCart();
}

// Remove all items
function clearCart() {
  cart = [];
  showCart();
}

// Show the cart on the screen and calculate the total
function showCart() {
  var html = "";
  var total = 0;

  // Go through every item in the cart one by one
  for (var i = 0; i < cart.length; i++) {
    html = html + "<li>" + cart[i].name + " - ₹" + cart[i].price +
           '<button onclick="removeFromCart(' + i + ')">Remove</button></li>';
    total = total + cart[i].price;   // add the price to the total
  }

  if (cart.length == 0) {
    html = "<li>Your cart is empty</li>";
  }

  document.getElementById("cart-list").innerHTML = html;
  document.getElementById("total").innerHTML = total;
  document.getElementById("cart-count").innerHTML = cart.length;
}

// Run once when the page opens
showCart();