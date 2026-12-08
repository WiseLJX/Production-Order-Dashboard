import express from 'express'
import { supabase } from './supabaseClient.js'

const router = express.Router()

// get all the order from the supabase
router.get('/', async (req, res) => {
  const { data, error } = await supabase
    .from('production_orders')
    .select('*')
    .order('order_ID', { ascending: true }) // get with number small to larger like 1 to 10 or A to Z

  if (error) return res.status(500).json({ error: error.message })
  res.json(data)
})

// status 500 is error
// status 400 is frontend problem
// status 200/201 is normal no problem

// create new order an save into supabase
router.post('/', async (req, res) => {
  const { order_ID, product_name, quantity, due_date } = req.body

  // Basic parameter validation
  if (!order_ID || !product_name || !quantity || quantity <= 0 || !due_date) {
    return res.status(400).json({ error: 'Please provide complete and valid order information.' })
  }

  const { data, error } = await supabase
    .from('production_orders')
    .insert([{ order_ID, product_name, quantity, status: 'Pending', due_date }])
    .select()
    .single()

  if (error) return res.status(500).json({ error: error.message })
  res.status(201).json(data)
})

// change or Update Order Status
router.patch('/:id/status', async (req, res) => {
  const { id } = req.params
  const { status } = req.body

  const validStatuses = ['Pending', 'In Progress', 'Completed']
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid state value' })
  }

  const { data, error } = await supabase
    .from('production_orders')
    .update({ status })
    .eq('order_ID', id)
    .select()
    .single()

  if (error) return res.status(500).json({ error: error.message })
  res.json(data)
})

export default router