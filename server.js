const express = require("express");
const PORT = 5000
const axios = require("axios"); //axios → used to call the OpenWeather API
require("dotenv").config(); //dotenv → used to read the API key securely from .env file

const app = express();
app.use(express.static("public"));

app.get("/weather", async (req, res) => {
  const city = req.query.city;
  const apiKey = process.env.API_KEY;

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await axios.get(url);

    res.json({
      city: response.data.name,
      temperature: response.data.main.temp,
      humidity: response.data.main.humidity,
      weather: response.data.weather[0].description
    });
  } catch (err) {
    res.json({ error: "City not found" });
  }
});

app.listen(PORT, () => {
  console.log(`🌦️ Weather App running on port:${PORT}`);
  console.log(`Visit http://localhost:${PORT}`);
});
