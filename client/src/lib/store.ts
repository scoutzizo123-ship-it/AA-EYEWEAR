import { defaultSettings, formatMad, type Product, type StoreSettings } from "@shared/catalog";

export type CartLine = { product: Product; quantity: number };

const CART_KEY = "aa-eyewear-cart";

export function loadCart(products: Product[]): CartLine[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const stored = JSON.parse(raw) as Array<{ id: string; quantity: number }>;
    return stored
      .map(line => {
        const product = products.find(item => item.id === line.id);
        return product ? { product, quantity: Math.max(1, Math.min(line.quantity, product.stock)) } : null;
      })
      .filter((line): line is CartLine => Boolean(line));
  } catch {
    return [];
  }
}

export function persistCart(cart: CartLine[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart.map(line => ({ id: line.product.id, quantity: line.quantity }))));
}

export function cartSubtotal(cart: CartLine[]) {
  return cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
}

export function cartCount(cart: CartLine[]) {
  return cart.reduce((sum, line) => sum + line.quantity, 0);
}

export function deliveryFor(subtotal: number, settings: StoreSettings = defaultSettings) {
  return subtotal >= settings.freeDeliveryThreshold ? 0 : settings.deliveryFee;
}

export function whatsappUrl(number: string, message: string) {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

export function createWhatsAppMessage(cart: CartLine[], customer: { name?: string; phone?: string; city?: string; address?: string; instructions?: string }, settings: StoreSettings) {
  const subtotal = cartSubtotal(cart);
  const delivery = deliveryFor(subtotal, settings);
  const total = subtotal + delivery;
  const lines = cart.map(line => `• ${line.product.name} × ${line.quantity} — ${formatMad(line.product.price * line.quantity)}`).join("\n");
  return [
    "AA EYEWEAR — NEW ORDER",
    "",
    lines,
    "",
    `Subtotal: ${formatMad(subtotal)}`,
    `Delivery: ${delivery ? formatMad(delivery) : "Free"}`,
    `Total: ${formatMad(total)}`,
    "",
    customer.name ? `Name: ${customer.name}` : "Name: —",
    customer.phone ? `Phone: ${customer.phone}` : "Phone: —",
    customer.city ? `City: ${customer.city}` : "City: —",
    customer.address ? `Address: ${customer.address}` : "Address: —",
    customer.instructions ? `Notes: ${customer.instructions}` : "",
    "Payment: Cash on delivery",
  ].filter(Boolean).join("\n");
}

export { formatMad };
