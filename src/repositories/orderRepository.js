const orders = [
  { id: 'ORD101', status: 'COMPLETED', amount: 5000 },
  { id: 'ORD102', status: 'PENDING', amount: 2000 },
]

async function findById(orderId) {
  return orders.find((o) => o.id === orderId)
}

module.exports = { findById }
