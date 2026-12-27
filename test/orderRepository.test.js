const { findById } = require('../src/repositories/orderRepository')

test('Should return order when it exists', async () => {
  //we testing the real repository, so no mock
  const result = await findById('ORD101')

  expect(result).toEqual({
    id: 'ORD101',
    status: 'COMPLETED',
    amount: 5000,
  })
})

test('Should return undefined when order does not exsits', async () => {
  const result = await findById('ORD99')

  expect(result).toBeUndefined()
})
