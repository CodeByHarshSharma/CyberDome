import app from './src/app.js'
import connectToDb from './src/config/database.js'

connectToDb().catch((error) => {
    console.error('Database connection failed:', error)
    if (!process.env.VERCEL) process.exit(1)
})

const PORT = Number(process.env.PORT) || 3000

if (!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`Server is running at port: ${PORT}`)
    })
}

export default app