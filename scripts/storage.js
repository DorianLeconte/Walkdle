"use strict";


/**
 * fetches the number of times a place has been visited and returns it.
 * returns 0 if the place isn't in localStorage.
 * @param {Place} place
 * @param {string} place.name the name of the place, used as the key when fetching the count.
 * @returns {number} .
 */
function getCount(place) {
    let nb = localStorage.getItem(place.name);
    if (nb == null) {return 0;}
    nb = JSON.parse(nb);
    nb = nb["n"];
    return nb;
}


/**
 * returns the total amount of times you validated a place
 * @returns {number} .
 */
function getTotal() {
    let total = 0;
    for (let i = 0; i < places.length; i++) {
        total = total + getCount(places[i]);
    }
    return total;
}


/**
 * increments the number of times you've visited a place in the storage of the user's browser.
 * @param {Place} place the place who's counter you have to increment.
 * @param {string} place.name the name of the place, used as the key when saving the count.
 */
function increment(place) {
    localStorage.setItem(place.name, JSON.stringify({ n: getCount(place)+1 }));
}


/**
 * decrements the number of times you've visited a place in the storage of the user's browser.
 * @param {Place} place the place who's counter you have to decrement.
 * @param {string} place.name the name of the place, used as the key when saving the count.
 * @throws {RangeError} if the count is below 1
 */
function decrement(place) {
    let nb = getCount(place);
    if (nb < 1) {throw new RangeError("the number to decrement cannot be below 1");}
    localStorage.setItem(place.name, JSON.stringify({ n: nb-1 }));
}


/**
 * returns true if the user has already validated the place today
 * @returns {boolean} .
 */
function isTodayDone() {
    let date = String(new Date().getFullYear()) + String(new Date().getMonth()) + String(new Date().getDate());
    let x = JSON.parse(localStorage.getItem("today"));
    if (x == null) {return false}
    if (x != date) {
        localStorage.removeItem("today");
        return false;
    }
    return true;
}


/**
 * sets today's date to true in localStorage and increments the counter for the daily place.
 */
function validateToday(place) {
    if (isTodayDone()) {throw new Error("trying to validate when it's already validated");}
    let date = String(new Date().getFullYear()) + String(new Date().getMonth()) + String(new Date().getDate());
    localStorage.setItem("today", JSON.stringify(date));
    increment(place);
}


/**
 * sets today's date to false in localStorage and decrements the counter for the daily place.
 */
function cancelToday(place) {
    if (!isTodayDone()) {throw new Error("trying to cancel but there is nothing to cancel");}
    let date = String(new Date().getFullYear()) + String(new Date().getMonth()) + String(new Date().getDate());
    localStorage.removeItem("today");
    decrement(place);
}


console.log("storage.js loaded correctly !");