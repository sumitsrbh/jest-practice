const { findById } = require('../repositories/orderRepository')

async function getOrder(orderId) {
  const result = await findById(orderId)
  if (!result) {
    throw new Error('Order not found ')
  }
  return result
}

module.exports = { getOrder }
