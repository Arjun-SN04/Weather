import React, { useState } from 'react'
import SearchBox from './searchBox'
import WeatherInfo from './weatherInfo'
const WeatherApp = () => {
    const [weatherinfo, setWeatherinfo] = useState({
        city: "Delhi",
        Feels_Like: 33.9,
        humidity: 51,
        temp: 31.62,
        tempMax: 31.62,
        tempMin: 31.62,
        weather: "haze"
    })

    let updateInfo = (result) => {
        setWeatherinfo(result)
    }
    return (
        <div>
            <SearchBox updateInfo={updateInfo} />
            <WeatherInfo info={weatherinfo} />
        </div>
    )
}

export default WeatherApp
