import express from 'express'
import cors from 'cors';
import {interpolate} from "./main.js"

const app = express()
app.use(cors())

app.use(express.json({ limit: '500mb' })) 

app.post('/start', async (req, res) => {
  try {
    const data = req.body
    // console.log(data)
    const result = interpolate(data, 1, 10, 0.1, 0.01)
    res.status(200).json(result)
    console.log("первый файл отправлен")
  } catch (err) {
    console.log(err)
    res.status(500).json("Ошибка"+err)
  }
})

app.listen(3501, 'localhost', (err) => {
  if (err) {
    console.log(`Всё сломалось... Всё сломалось!!! ${err}`)
  }else{
    console.log(`Сервер запущен на порту ${3501}`)
  }
  
});

