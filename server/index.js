import express from 'express'
import cors from 'cors'
import authRouter from './routes/authRoutes.js'
import profileUpdateRoute from './routes/profileUpdateRoute.js'
import path from 'path' 

const app = express()
app.use(cors())
app.use(express.json())

// mount routes
app.use('/auth', authRouter)
app.use('/profile', profileUpdateRoute) // e.g. GET /profile, PUT /profile

// serve static uploads (for profile pictures)
app.use('/uploads', express.static(path.join(process.cwd(), '/uploads')))


app.listen(process.env.PORT, () => {
  console.log("Server is running back end")
}) 