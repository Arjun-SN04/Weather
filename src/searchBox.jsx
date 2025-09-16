import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./searchBox.css";
import { useState } from 'react';

export default function SearchBox({ updateInfo }) {
    const [city, setCity] = useState("");

    // use the correct endpoint
    const url = "https://api.openweathermap.org/data/2.5/weather";

    // Vite environment variable
    const key = import.meta.env.VITE_API_KEY;

    // fetch weather info
    const getweatherInfo = async () => {
        if (!city) return;
        try {
            const res = await fetch(`${url}?q=${city}&appid=${key}&units=metric`);
            const jsonRes = await res.json();
            console.log(jsonRes);
            let result = {
                city: city,
                temp: jsonRes.main.temp,
                tempMin: jsonRes.main.temp_min,
                tempMax: jsonRes.main.temp_max,
                weather: jsonRes.weather[0].description,
                Feels_Like: jsonRes.main.feels_like,
                humidity: jsonRes.main.humidity,
            }
            console.log(result)
            return result
        } catch (err) {
            console.error("Error fetching weather:", err);
        }
    };

    const handleChange = (evt) => {
        setCity(evt.target.value);
    };

    const handleSubmit = async (evt) => {
        evt.preventDefault();
        console.log(city);
        setCity("");
        let info = await getweatherInfo();
        updateInfo(info)
    };

    return (
        <div className="searchBox">

            <form onSubmit={handleSubmit}>
                <TextField
                    id="outlined-basic"
                    label="City"
                    variant="outlined"
                    required
                    value={city}
                    onChange={handleChange}
                />
                <br />
                <br />
                <Button variant="contained" type="submit">
                    Send
                </Button>
            </form>
        </div>
    );
}
