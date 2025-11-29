let weatherApp = document.querySelector('.weather-app')

function renderCity( data){
    // weatherApp.innerHTML = ''
    // let weatherCard = document.createElement( 'div')
    // weatherCard.classList.add('weather-card')

    // let info = document.createElement ('div')
    // info.classList.add('info')

    // let weatherIcon= document.createElement('div')
    // weatherIcon.classList.add('weather-icon')

    // let temp = Math.round(data.main.temp)
    // let icon = gradus( temp)
    // weatherIcon.innerHTML = `<img src = "${icon}"/>`

    // weatherCard.append(weatherIcon)
    // weatherApp.append(weatherCard)
}

let input = document.getElementById("input")
let sendBtn = document.getElementById("btn")
let card = document.getElementById("weather-card")

console.log(card);
console.log(input.value); 



function getWeather(item) {
    if (item.value === "kemin") {
        card.innerHTML =`
        <div class="card">
            <div class="title">
             <h1>kemin</h1>
              <h3>18С</h3>
             <h3>cloudy</h3>
             <h4>5 km/h</h4>
            </div>
            <div>
              <img src="./img/rain.svg"/>
            </div>
        </div>`
        
    }else if (item.value === "batken") {
        card.innerHTML =`
        <div class="card">
            <div class="title">
             <h1>batken</h1>
              <h3>19С</h3>
             <h3>cloudy</h3>
             <h4>4 km/h</h4>
            </div>
            <div>
              <img src="./img/rain.svg"/>
            </div>
        </div>`
        
    }
    else if (item.value === "kara-Kol") {
        card.innerHTML =`
        <div class="card">
            <div class="title">
             <h1>kara-Kol</h1>
              <h3>14С</h3>
             <h3>cloudy</h3>
             <h4>3 km/h</h4>
            </div>
            <div>
              <img src="./img/rain.svg" />
            </div>
        </div>`
        
    }

}
sendBtn.onclick = () => getWeather(input)

