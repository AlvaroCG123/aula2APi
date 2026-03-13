import express from 'express'
const app = express()
const port = 3000

import routerFilmes from './routes/filmes'

app.use(express.json())

app.use("/filmes", routerFilmes)

app.get('/', (req, res) => {
  res.send('API FUNCIONANDO')
})

app.listen(port, () => {
  console.log(`SERVIDOR RODANDO NA PORTA: ${port}`)
})
