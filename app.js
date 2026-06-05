const express = require('express')
const cors = require('cors')
const app = express()
const port = 5000

const db = require('./models')
const concertRoutes = require('./routes/concert.routes')
const ticketRoutes = require('./routes/ticket.routes')
const transactionRoutes = require('./routes/transaction.routes')
const loginRoutes = require('./routes/login.routes')
const exportRoutes = require('./routes/export.routes')
const path = require('path');   

db.sequelize.authenticate()
    .then(() => console.log('Model ORM terhubung'))
    .catch((err) => console.error(err.message))

app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}))
app.use(express.json())
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

// login tidak perlu token
app.use('/login', loginRoutes)

// concerts GET publik, POST/PUT/DELETE butuh token (sudah diatur di routenya)
app.use('/concerts', concertRoutes)

// tickets dan transactions butuh token (sudah diatur di routenya)
app.use('/tickets', ticketRoutes)
app.use('/transactions', transactionRoutes)
app.use('/export', exportRoutes)

app.get('/', (req, res) => {
    res.send('API TicketZone Berhasil Dijalankan!')
})

app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`)
})