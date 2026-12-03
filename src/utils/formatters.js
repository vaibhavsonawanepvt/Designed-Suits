export function getDiscountedPrice(price, discount = 0) {
  const numericPrice = Number(price) || 0;
  const numericDiscount = Number(discount) || 0;
  if (numericDiscount <= 0) return numericPrice;
  return Math.round(numericPrice * (1 - numericDiscount / 100));
}

export function formatCurrency(amount) {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(num);
}

export function buildWhatsAppOrderUrl(order, boutiquePhone = '919820455100') {
  const itemsText = order.items
    .map(
      (item, index) =>
        `${index + 1}. ${item.name} (Size: ${item.size}, Color: ${item.color}) x${item.quantity} - ${formatCurrency(
          item.unitPrice * item.quantity
        )}`
    )
    .join('\n');

  const message = [
    `*Designed Suits Boutique - New Order*`,
    `Order ID: ${order.id}`,
    `Customer: ${order.customerName}`,
    `Mobile: ${order.mobile}`,
    `Address: ${order.address}`,
    `Payment: ${order.paymentMethod}`,
    ``,
    `*Items:*`,
    itemsText,
    ``,
    `*Total: ${formatCurrency(order.total)}*`,
  ].join('\n');

  return `https://wa.me/${boutiquePhone}?text=${encodeURIComponent(message)}`;
}
