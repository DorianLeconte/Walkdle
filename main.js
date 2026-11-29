"use scrict";


/**
 * gives a random item from the place array.
 * will always give the same place on the same day.
 * @returns {name: string, mapsLink: string, image: string}
 * name is a simple string
 * mapsLink is a link to google maps (https://maps.app.goo.gl/xxx)
 * image is a relative path (data/image.png)
 */
function getRandomPlace() {
    const date = new Date();
    let seed = date.getFullYear() + date.getMonth() + date.getDate() + date.getDay();

    seed = seed % places.length;

    return places[seed];
}


/**
 * replaces the informations on the html page with the daily place
 */
function dailyWindow() {
    let placeDex = document.getElementById("dex");
    placeDex.style.display = "none";

    let window = document.getElementById("endroit");

    let placeName = document.getElementById("placeName");
    placeName.textContent = DailyPlace.name;

    let lien = document.getElementById("lien");
    lien.href = DailyPlace.mapsLink;


    window.style.display = "block";
}


/**
 * makes the "valider" button green
 */
function validate() {
    let bouton = document.getElementById("bouton");
    if (isTodayDone()) {// cancel
        bouton.style.backgroundColor = "palevioletred";
        bouton.textContent = "Valider"
        cancelToday(DailyPlace);
    }
    else {// cancel
        bouton.style.backgroundColor = "aquamarine";
        bouton.textContent = "Cancel ?"
        validateToday(DailyPlace);
    }
}



// ========================
// ========  Main  ========
// ========================

let daily = document.getElementById("todayButton");
daily.addEventListener("click", dailyWindow);

let bouton = document.getElementById("bouton");
if (isTodayDone()) {// cancel
    bouton.style.backgroundColor = "aquamarine";
    bouton.textContent = "Cancel ?"
}
else {// cancel
    bouton.style.backgroundColor = "palevioletred";
    bouton.textContent = "Valider"
}
bouton.addEventListener("click", validate);

let dexButton = document.getElementById("dexButton");
dexButton.addEventListener("click", dex)


const DailyPlace = getRandomPlace();


console.log("main.js loaded correctly !");