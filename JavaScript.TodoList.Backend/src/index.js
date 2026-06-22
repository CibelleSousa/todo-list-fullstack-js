import app from './app.js'
import { PORT } from '../config.js'

app.start(PORT)

export default app.express