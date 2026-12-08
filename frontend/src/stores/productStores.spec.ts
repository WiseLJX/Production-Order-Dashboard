import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { ProductOrderData } from './productStores'

describe('ProductOrderData', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.restoreAllMocks()
  })

  it('fetches and maps orders from the backend API', async () => {
    const mockApiResponse = [
      {
        order_ID: 'OI001',
        product_name: 'Servo Motor',
        quantity: 50,
        status: 'Pending',
        due_date: '2026-12-15'
      }
    ]

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockApiResponse
      })
    )

    const store = ProductOrderData()
    await store.fetchOrders()

    expect(store.orders).toHaveLength(1)
    expect(store.orders[0]).toEqual({
      Order_Id: 'OI001',
      Product_Name: 'Servo Motor',
      Quantity: 50,
      status: 'Pending',
      Due_Date: '2026-12-15'
    })
  })

  it('toggles order status strictly between Pending and In Progress', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ status: 'In Progress' })
    })
    vi.stubGlobal('fetch', fetchMock)

    const store = ProductOrderData()
    store.orders = [
      {
        Order_Id: 'OI001',
        Product_Name: 'Servo Motor',
        Quantity: 50,
        status: 'Pending',
        Due_Date: '2026-12-15'
      }
    ]

    await store.toggleOrderStatus('OI001')
    expect(store.orders[0]?.status).toBe('In Progress')

    // Toggle back to Pending
    fetchMock.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ status: 'Pending' })
    })

    await store.toggleOrderStatus('OI001')
    expect(store.orders[0]?.status).toBe('Pending')
  })
})