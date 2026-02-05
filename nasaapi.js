"use strict";
(function() {

window.addEventListener("load", init);

function init(){
    id("submit").addEventListener("click", call);
}

function getDate(){
    return document.getElementById('dateSearch').value;
}

function call(){
    let request = ' ';
    fetch(`https://api.nasa.gov/planetary/apod/?date=` + getDate() + `&api_key=Rkhw7gJ5BM8upRluSHhZQebBGdgnoARlTTpg30t7`).then(response =>{
        return response.json();
    }).then(async function(myJSON){
        request = `https://api.nasa.gov/planetary/apod/?date=` + getDate() + `&api_key=Rkhw7gJ5BM8upRluSHhZQebBGdgnoARlTTpg30t7`;
        await fetch(request).then(function (response){
            return response.json();
        }).then(function (myJSON){
            let p = document.getElementById("description");
            p.innerHTML = myJSON.explanation;

            let img = document.getElementById("spacePic");
            img.src = myJSON.url;
            
            // Show the content after loading
            id("body").classList.remove("hidden");
        })
        console.log(`https://api.nasa.gov/planetary/apod/?date=` + getDate() + `&api_key=Rkhw7gJ5BM8upRluSHhZQebBGdgnoARlTTpg30t7`);
    });
} 

/////////////////////////////////////////////////////////////////////
// Helper functions
async function statusCheck(res) {
    if (!res.ok) {
        throw new Error(await res.text());
    }
    return res;
}
function id(id) {
    return document.getElementById(id);
}
  
function qs(selector) {
    return document.querySelector(selector);
}
  
function qsa(selector) {
    return document.querySelectorAll(selector);
}
})();