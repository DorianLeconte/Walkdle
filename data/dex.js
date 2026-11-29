"use strict";

/**
 * makes the dex visible
 */
function dex() {
    document.getElementById("endroit").style.display = "none";
    
    document.getElementById("dex").style.display = "block";
    
    let grid = document.getElementById("dex-grid");
    while (grid.firstChild) {grid.removeChild(grid.firstChild);}

    document.getElementById("total").textContent = `Total : ${getTotal()}`;

    for (let i = 0; i < places.length; i++) {
        let place = places[i];
        let nb = getCount(place);
        let div = document.createElement("div");

        if (nb == 0) {div.classList = "dex-card locked";}
        else if (nb == 1) {div.classList = "dex-card bronze";}
        else if (nb == 2) {div.classList = "dex-card silver";}
        else {div.classList = "dex-card gold";}

        let dexNumber = document.createElement("span");
        dexNumber.classList = "dex-number";
        let n = place.dexNb;
        n = String(n);
        if (n.length == 1) {n = `#00${n}`}
        else if (n.length == 2) {n = `#0${n}`}
        else if (n.length == 3) {n = `#${n}`}
        dexNumber.textContent = n;
        div.appendChild(dexNumber);

        let img = document.createElement("img");
        img.classList = "dex-img";
        img.src = place.image;
        div.appendChild(img);

        let dexName = document.createElement("span");
        dexName.classList = "dex-name";
        dexName.textContent = place.name;
        div.appendChild(dexName);

        grid.appendChild(div);
    }
}

/*

#dex-grid {
    grid-template-columns: repeat(5, minmax(0, 1fr));
    change the repeat(X, ...) to change the number of images per row
}

<div class="dex-card locked">
    <span class="dex-number">#001</span>
    <img class="dex-img" src="data/CaenDefault.png" alt="Unknown">
    <span class="dex-name">Unknown</span>
</div>
*/



console.log("dex.js loaded correctly !");