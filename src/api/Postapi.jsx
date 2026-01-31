
import axios from "axios";

//making instance 
const api = axios.create({
    baseURL : "https://restcountries.com/v3.1",
})

function getCountryData(){
return (
    api.get("/all?fields=name,population,region,capital,flags")
)
};

export default getCountryData