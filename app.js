// Select element by ID
// const banner = document.getElementById("banner");

// // Select multiple elements by class name
// const infoParagraphs = document.getElementsByClassName("info");

// // Button click event
// document.getElementById("changeTextBtn").addEventListener("click", function() {
//     // Change banner text
//     banner.innerText = "Hello JavaScript DOM! 🎯";

//     // Change color of all .info paragraphs
//     for (let i = 0; i < infoParagraphs.length; i++) {
//         infoParagraphs[i].style.color = "blue";
//     }
// });


const banner = document.getElementById('banner')

const infoParagraphs = document.getElementsByClassName('info')

const changeTextBtn = document.getElementById('changeTextBtn');

changeTextBtn.addEventListener('click',function(){

    banner.innerText = "Hello Developer"

    changeTextBtn.innerText = new Date().toLocaleString()

    for(let i = 0 ; i < infoParagraphs.length ; i++){

        infoParagraphs[i].style.color = "Blue";
        infoParagraphs[i].style.backgroundColor = "Red";
    }
})