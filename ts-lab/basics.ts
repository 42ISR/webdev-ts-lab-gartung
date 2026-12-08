type OrderStatus = "new" | "cooking" | "delivering" | "done" | "cancelled"

function statusLabel(status: OrderStatus): string {
  switch (status) {
    case "new":
      return "новый"
    case "cooking":
      return "готовится"
    case "delivering":
      return "вв доставке"
    case "done":
      return "завершён"
    case "cancelled":
      return "отменён"
  }
}
console.log(statusLabel("new"))
console.log(statusLabel("cooking"))
console.log(statusLabel("delivering"))
console.log(statusLabel("done"))
console.log(statusLabel("cancelled"))

function orderTotal(price: number, quantity: number, deliveryFee: number = 0): number {
  return price * quantity + deliveryFee
}
console.log(orderTotal(250,2,150))
console.log(orderTotal(250,2))

function isFinalStatus(status: OrderStatus): boolean {
  return status === "done" || status === "cancelled"
}

console.log(isFinalStatus("done"))
console.log(isFinalStatus("new"))

function parseQuantity(raw: unknown): number | null {
  if (typeof raw === "number" && Number.isInteger(raw) && raw > 0) {
    return raw
  }
  if (typeof raw === "string") {
    const n = Number(raw)
    if (Number.isInteger(n) && n > 0) {
      return n
    }
  }
  return null
}

console.log(parseQuantity("2"))
console.log(parseQuantity(2))
console.log(parseQuantity(2.5))
console.log(parseQuantity(-1))

type Discount = 0 | 5 | 10 | 15

function applyDiscount(total: number, discount: Discount): number {
  return total - (total * discount) / 100
}

console.log(applyDiscount(1000, 0))
console.log(applyDiscount(1000, 10))
console.log(applyDiscount(1000, 15))