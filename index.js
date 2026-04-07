const color_array = ["Black","White","Gray","Silver","Maroon","Red","Purple","Fuchsia","Green"];
const alphabet = ["a", "b", "c", "d", "e", "f"];
const numbers = [0,1,2,3,4,5,6,7,8,9];
const colorFlipper = document.getElementById("color-flipper");
const simpleHex = document.getElementById("simpleHex");
const color_name = document.getElementById("color");
const backgroundColor = document.body;
const clickMeButton = document.getElementById("clickMe");

let is_simpleHex = false ;

function generate_random_hex(){
    let hex_code = "#" ;
    for (let i = 0 ; i < 6; i++){
        let random_type = Math.floor(Math.random()*2);
        let random_character
        if (random_type ===0){
            random_character = alphabet[Math.floor(Math.random()*6)];
        }
        else{
            random_character = numbers[Math.floor(Math.random()*10)];
        }
        hex_code += random_character;
    }
    return hex_code;
}

function changeColor(){
    let random_color ;
    if (is_simpleHex === false) {
        random_color = color_array[Math.floor(Math.random()*9)] ;
    }
    else{
        random_color = generate_random_hex();
    }
    color_name.textContent = random_color;
    backgroundColor.style.backgroundColor = random_color;
}

colorFlipper.addEventListener("click",event =>{
    is_simpleHex = false ;
})

simpleHex.addEventListener("click",event =>{
    is_simpleHex =true ;
})

