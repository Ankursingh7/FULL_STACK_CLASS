function createCheckout(discountPercent) {
  return function (gstPercent) {
    return function (itemPrice) {
      const discounted = itemPrice - (itemPrice * discountPercent) / 100;
      const finalTotal = discounted + (discounted * gstPercent) / 100;
      return `Original Price: $${itemPrice}
Final Price: $${finalTotal.toFixed(2)}`;
    };
  };
}

const festiveCheckout = createCheckout(10);

const electronicsCheckout = festiveCheckout(18);
console.log()
console.log(electronicsCheckout(5000)); // Final Price: ₹5310.00
