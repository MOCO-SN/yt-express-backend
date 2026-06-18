const express = require("express");
const cors = require("cors");
const ytdl = require('@distube/ytdl-core');

const app = express();

app.use(cors());

app.get("/download", async (req, res) => {
  try {
    const { url } = req.query;

    if (!url || !ytdl.validateURL(url)) {
      return res.status(400).json({
        success: false,
        message: "Invalid YouTube URL",
      });
    }

    const info = await ytdl.getInfo(url);

    const formats = info.formats
      .filter((f) => f.url)
      .map((f) => ({
        qualityLabel: f.qualityLabel,
        mimeType: f.mimeType,
        url: f.url,
        hasVideo: f.hasVideo,
        hasAudio: f.hasAudio,
      }));

    return res.json({
      success: true,
      url: `https://www.youtube.com/embed/${info.videoDetails.videoId}`,
      title: info.videoDetails.title,
      thumbnail: info.videoDetails.thumbnails?.pop()?.url,
      info: formats,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

const PORT = process.env.PORT || 4000;

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Running on ${PORT}`);
  });
}

module.exports = app;