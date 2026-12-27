const { getOrder } = require('../src/services/orderService')
const oderRepository = require('../src/repositories/orderRepository')
jest.mock('../src/repositories/orderRepository.js')

beforeEach(() => {
  jest.clearAllMocks()
})

describe('Order Service', () => {
  test('Should return order when it exists', async () => {
    // Arrange
    oderRepository.findById.mockResolvedValue({
      id: 'ORD101',
      status: 'COMPLETED',
      amount: 5000,
    })

    //Act
    const result = await getOrder('ORD101')

    //   Assert
    expect(result).toEqual({
      id: 'ORD101',
      status: 'COMPLETED',
      amount: 5000,
    })

    //   This verifies the interaction between the service and its dependency.
    expect(oderRepository.findById).toHaveBeenCalledWith('ORD101')
  })

  test('Should throw error when order does not exist', async () => {
    oderRepository.findById.mockResolvedValue(undefined)

    await expect(getOrder('ORD999')).rejects.toThrow('Order not found')

    expect(oderRepository.findById).toHaveBeenCalledWith('ORD999')
    expect(oderRepository.findById).toHaveBeenCalledTimes(1)
  })

  test('Should propagate repository error', async () => {
    oderRepository.findById.mockRejectedValue(new Error('Database unavailable'))

    await expect(getOrder('ORD101')).rejects.toThrow('Database unavailable')

    expect(oderRepository.findById).toHaveBeenCalledWith('ORD101')
  })
})
