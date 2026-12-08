import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import orderRoutes from './orderRoutes.js'


dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

// 中间件：允许前端跨域访问 & 自动解析 JSON 请求体
app.use(cors())
app.use(express.json())

// 挂载订单路由
app.use('/api/orders', orderRoutes)

app.listen(PORT, () => {
  console.log(`后端服务器已启动: http://localhost:${PORT}`)
})