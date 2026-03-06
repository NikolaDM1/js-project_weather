import axios from 'axios';

export async function getWeather(location) {
    try {
        return await axios.get(process.env.API_URL+"/v1/current.json", {

            params: {
                key: process.env.API_KEY,
                q: location,
                aqi: "no"
            }
        })
    } catch (exception) {
        return alert("Something went wrong, please try again later")
    }

    }
export async function getForecast(days, location) {
    try {
        return await axios.get(process.env.API_URL+"/v1/forecast.json", {
            params: {
                key: process.env.API_KEY,
                aqi: "no",
                alert: "no",
                days: days,
                q: location
            }
        })
    } catch (exception) {
        return alert("Domething went wrong, please try again later")
    }
}
