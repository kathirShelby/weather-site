const apiKey = "83f4565339da830ef9bdda20347af710";

const searchBox = document.querySelector('.search-bar');
const searchBtn = document.querySelector(".search-button");
const weatherIcon = document.querySelector(".weather-icon")

async function checkWeather(city){
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    const responde = await fetch(url)
    const data  = await responde.json();

    console.log(data)

    document.querySelector(".city").innerHTML =data.name;
    document.querySelector(".temp").innerHTML= Math.round (data.main.temp)+"°C";
    document.querySelector(".humidity").innerHTML =
        data.main.humidity + "%";

    document.querySelector(".wind").innerHTML =
        data.wind.speed + " km/h";

if(data.weather[0].main === "Clouds"){
    weatherIcon.src = "/images/cloud.svg";
}
else if(data.weather[0].main === "Clear"){
    weatherIcon.src = "/images/sun.svg";
}
else if(data.weather[0].main === "Rain"){
    weatherIcon.src = "/images/rain.svg";
}
else if(data.weather[0].main === "Thunderstorm"){
    weatherIcon.src = "/images/thunder.svg";
}
else if(data.weather[0].main === "Snow"){
    weatherIcon.src = "/images/snow.svg";
}
else if(data.weather[0].main === "Mist"){
    weatherIcon.src = "/images/mist.svg";
}

}
searchBtn.addEventListener("click",()=>{
    checkWeather(searchBox.value);
});
