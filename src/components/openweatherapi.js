import axios from "axios";

export async function getGeoLocationCoords(lat, lon) {
    return await axios.get(process.env.API_URL+"1.0/reverse", {
        params: {
            lat: lat,
            lon: lon,
            limit: 1,
            appid: process.env.OPENWEATHER_API_KEY
        }
    })
}

