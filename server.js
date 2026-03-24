const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

const HEADERS = {
  "User-Agent": "Mozilla/5.0",
  "Referer": "https://embed.wplay.me/"
};

// 🎬 MOVIE STREAM
app.get("/stream/movie/:id", async (req, res) => {
  const id = req.params.id;

  try {
    const { data } = await axios.get(
      `https://embed.wplay.me/embed/movie/${id}`,
      { headers: HEADERS }
    );

    const match = data.match(/https?:\/\/[^"' ]+\.m3u8[^"' ]*/);

    if (match) {
      return res.json({
        streams: [
          {
            title: "WPlay Movie",
            url: match[0],
            headers: HEADERS
          }
        ]
      });
    }

    res.json({ streams: [] });

  } catch {
    res.json({ streams: [] });
  }
});


// 📺 TV SERIES STREAM
app.get("/stream/tv/:id/:season/:episode", async (req, res) => {
  const { id, season, episode } = req.params;

  try {
    const { data } = await axios.get(
      `https://embed.wplay.me/embed/tv/${id}/${season}/${episode}`,
      { headers: HEADERS }
    );

    const match = data.match(/https?:\/\/[^"' ]+\.m3u8[^"' ]*/);

    if (match) {
      return res.json({
        streams: [
          {
            title: `S${season} E${episode}`,
            url: match[0],
            headers: HEADERS
          }
        ]
      });
    }

    res.json({ streams: [] });

  } catch {
    res.json({ streams: [] });
  }
});


// ❤️ HEALTH CHECK
app.get("/", (req, res) => {
  res.send("OK");
});

app.listen(process.env.PORT || 3000);
