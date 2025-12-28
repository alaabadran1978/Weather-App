




let cityName = document.querySelector("#cityName");
let tempDegree = document.querySelector("#tempDegree");
let imgIcon = document.querySelector("#imgIcon");
let statusWeather = document.querySelector("#statusWeather");
let searchInput = document.querySelector('#boxInput');

let API_key = "9c45c76ed9f641e08e8130833250705";
let baseUrl = "https://api.weatherapi.com/v1/forecast.json?days=3";

searchInput.addEventListener('input',function(){
    startApp(this.value)
})


async function startApp(city){
    await displayWeather(city); 
}



async function getData(city) {
let weatherData = await fetch(`${baseUrl}&key=${API_key}&q=${city}`);
 let data = await weatherData.json();
  console.log(data);
  return data;
}

async function displayWeather(city='london') {
    
  let weathData = await getData(city);
  let { location, current } = weathData;
  let { name } = location;
  let { condition, temp_c } = current;
  let { text, icon } = condition;

  cityName.innerHTML = name;
  statusWeather.innerHTML = text;
  tempDegree.innerHTML = temp_c;
  imgIcon.setAttribute("src", "https:" + icon);

  let day2 = weathData.forecast.forecastday[1];
  document.getElementById("day2-name").innerHTML = new Date(day2.date).toLocaleDateString("en-US", { weekday: 'long' });
  document.getElementById("day2-icon").src = "https:" + day2.day.condition.icon;
  document.getElementById("day2-temp").innerHTML = day2.day.avgtemp_c + "°C";
  document.getElementById("day2-text").innerHTML = day2.day.condition.text;


  let day3 = weathData.forecast.forecastday[2];
  document.getElementById("day3-name").innerHTML = new Date(day3.date).toLocaleDateString("en-US", { weekday: 'long' });
  document.getElementById("day3-icon").src = "https:" + day3.day.condition.icon;
  document.getElementById("day3-temp").innerHTML = day3.day.avgtemp_c + "°C";
  document.getElementById("day3-text").innerHTML = day3.day.condition.text;
}



// ^Html

// ^console
displayWeather();





