import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./Weatherinfo.css"


const WeatherInfo = ({ info }) => {

    return (
        <div className="WeatherInfo">
            <h1>Weather Info</h1>

            <div className="card-container">
                <Card sx={{ maxWidth: 390 }}>
                    <CardMedia
                        sx={{ height: 140 }}
                        image="https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                        title="green iguana"
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            <h4>{info.city}</h4  >
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            <p> Temparature :  {info.temp}&deg;C</p>
                            <p>Humidity : {info.humidity} </p>
                            <p>Temp Max : {info.tempMax}&deg;C</p>
                            <p> Temp Min : {info.tempMin}&deg;C</p>
                            <p> Feels Like : {info.Feels_Like}&deg;C</p>
                            <p> Weather : {info.weather}</p>
                        </Typography>
                    </CardContent>

                </Card>
            </div>
        </div>
    )
}

export default WeatherInfo
