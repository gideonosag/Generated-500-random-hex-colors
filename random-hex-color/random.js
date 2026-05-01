"use strict"; 

// using loop to generate 30 random hex colors 

for (let i = 0; i < 500 ; i++){
  let blue = Math.floor(Math.random()*225).toString(16); 
  let green = Math.floor(Math.random()*225).toString(16); 
  let yellow = Math.floor(Math.random()*225).toString(16); 


  let colors = "#" + blue.padStart(2, "0") + green.padStart(2, "0") + yellow.padStart(2, "0"); 

  console.log(blue, green, yellow, colors)
}