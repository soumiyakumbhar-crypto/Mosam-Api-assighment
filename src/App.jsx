import  {useState} from 'react'

const App = () => {

const [weather, setWeather] = useState()
const [city, setCity] = useState("")

const fetchWeather = async () => {
  const response = await fetch(
    `http://api.weatherapi.com/v1/current.json?key=6b478d9847514aa99d1111101261205&q=${city}&aqi=no`

  )
  const data = await response.json()
  setWeather (data)
}

  return (
    <>
    <input type= 'text' value={city} placeholder='enter a city name...'
     onChange={ (e)=> setCity(e.target.value) }></input>
    <h1>{weather?.location. name} </h1>
    <h2>Temprature: {weather?.current.temp_c} °C</h2>
      <h2>Condition:<img src={weather?.current.condition.icon}/>{weather?.current.condition.text}</h2>
<button type='button' onClick={fetchWeather}>show weather</button>
</>
  )
}

export default App 
