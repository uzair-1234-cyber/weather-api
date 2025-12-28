const apiKey = '854237e43a2e3637224e3394327675bd';
const apiUrl = 'https://api.openweathermap.org/data/2.5/weather';

const searchBox = document.querySelector("#search-input");
const searchBtn = document.querySelector("#search-button");
const temp = document.querySelector("#temp");
const city = document.querySelector("#city");
const country = document.querySelector("#country");
const feeling = document.querySelector("#howitfeels");
const humidity = document.querySelector(".humidity");
const wind = document.querySelector(".wind");
// console.log(searchBox.innerHTML);
// console.log(searchBtn.innerHTML);
// console.log(temp.innerHTML);
// console.log(city.innerHTML);
// console.log(country.innerHTML);
// console.log(feeling.innerHTML);


document.querySelector(".weather").style.display = "block";



searchBtn.addEventListener( 'click', () => {
const  search = searchBox.value 
if (search) {
     fetchWeather(search);
}
})





function  fetchWeather(search) {
    
    const url = `${apiUrl}?q=${search}&appid=${apiKey}`;


fetch(url).then(Response => Response.json()).then((data) => {
city.innerHTML = data.name;
temp.innerHTML = `${data.main.temp}°C`;
country.innerHTML = data.sys.country ;
feeling.innerHTML = data.weather[0].description ;
humidity.innerHTML = `${data.main.humidity}%`;
wind.innerHTML = `${data.wind.speed}km/h`
    })


    //    searchBox.value = '';
}



