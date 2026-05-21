import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [city,setCity] = useState('');
  const [weather,setWeather]=useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {

    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);

  }, []);


  const fetchWeather = async () => {

    if(city.trim() === ""){
      setError("Please enter a valid city name");
      setWeather(null);
      return;
   }


    try{
      const API_KEY=import.meta.env.VITE_API_KEY;
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
      setLoading(true);
      const response = await fetch(url);
      const data = await response.json();

      if(data.cod === "404"){
        setError("City not found");
        setWeather(null);
        return;
      }

      setWeather(data);
      setLoading(false);
      setError("");
      setCity("");
    }catch(error){
      setError("City not found");
      setCity("");
    }
  }

  return (
    <div className="container">

      <h1>know the weather conditions in your city</h1>

      <div className="search">
        <input className="inputcity"
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
        />

        <button className="btn" onClick={fetchWeather}>
         Search
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {loading && <p className="loading">Loading...</p>}

      
      {weather && weather.main && (
        <div className="weather-info">
          <h2 className="city">{weather.name}</h2>

          <p className="datetime">{currentTime.toLocaleString("en-US", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    hour: "numeric",
                    minute: "numeric",
                    hour12: true,
            })}

          </p>
          <img className="icon" src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt={weather.weather[0].description}/>
          

          <p className="temp">{weather.main.temp}°C</p>

          <p className="weather">☁ Weather: {weather.weather[0].main}</p>

          <p className="humidity">💧 Humidity: {weather.main.humidity}%</p>

          <p className="wind">🌬 Wind Speed: {weather.wind.speed} m/s</p>
        </div>
      )}
      

    </div>
  )


  

  
}

export default App
