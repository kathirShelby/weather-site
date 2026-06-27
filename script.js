const apiKey = "83f4565339da830ef9bdda20347af710";

const searchBox = document.querySelector(".search-box");
const searchBtn = document.querySelector(".search button");

async function checkWeather(city) {

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    const response = await fetch(url);
    const data = await response.json();

    console.log(data);

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML =
        Math.round(data.main.temp) + "°C";

    document.querySelector(".humidity").innerHTML =
        data.main.humidity + "%";

    document.querySelector(".wind").innerHTML =
        data.wind.speed + " km/h";
        
}

searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});