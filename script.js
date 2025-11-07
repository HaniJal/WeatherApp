window.onload = function() {
const apiKey= "4027c61d9bfd7db7b76e6a881fa23569";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const searchCity = document.querySelector(".search input");
const btn = document.querySelector(".search button");
const weatherImg = document.querySelector(".weather-icon");

/**function isValidCity(city) {
    return /^[a-zA-Z\s]+$/.test(city); 
}**/
async function weather(city){
    /**if(! isValidCity){
        document.querySelector(".error").style.display = "block";
    }**/
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    if(!response.ok){
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    }else{
        var data = await response.json();
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + " °C";
    document.querySelector(".humidity").innerHTML = data.main.humidity+ " %";
    document.querySelector(".wind").innerHTML = Math.round(data.wind.speed) + " km/h";
    if(data.weather[0].main == "Clouds"){
        weatherImg.src = "images/clouds.png";
    }
    else if(data.weather[0].main == "Clear"){
        weatherImg.src = "images/clear.png";
    }
    else if(data.weather[0].main == "Rain"){
        weatherImg.src = "images/rain.png";
    }
    else if(data.weather[0].main == "Drizzle"){
        weatherImg.src = "images/drizzle.png";
    }
    else if(data.weather[0].main == "Mist"){
        weatherImg.src = "images/mist.png";
    }
    else if(data.weather[0].main == "Snow"){
        weatherImg.src = "images/snow.png";
    }
    
    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
    }
    
}
btn.addEventListener("click", ()=>{
    weather(searchCity.value.trim());
});
searchCity.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      weather(searchCity.value.trim());
    }
  });
}
