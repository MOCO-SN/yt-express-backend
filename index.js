const express = require('express')
const ytdl = require('ytdl-core')
const cors = require('cors')

const app = express()
app.use(cors())

app.get('/download', async (req, res) => {
    try {
        const url = decodeURIComponent(req.query.url)
        const videoId = await ytdl.getURLVideoID(url)
        const metaInfo = await ytdl.getInfo(url)
        let data = {
            url: 'https://www.youtube.com/embed/'+videoId,
            info: metaInfo.formats
        }
        return res.send(data)
    } catch(error) {
        return res.status(500).send({ error: error.message })
    }
})

const PORT = process.env.PORT || 4000
if (!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`Server is running on PORT: ${PORT}`)
    })
}

module.exports = (req, res) => app(req, res)