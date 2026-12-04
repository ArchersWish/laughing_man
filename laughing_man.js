const SQUARE_COUNT = 25;
const TIMER_SPEED = 10;
const SPEED = 2;
//First Square
const firstSquare = document.querySelector("#square");
firstSquare.style.left = "225px"; //width/2 - boxwidth/2
firstSquare.style.top = "175px"; 

firstSquare.addEventListener("click", ()=>{
    alert("OMG YOU CLICKED ME");
});

//All other squares
let box = document.querySelector("#box");
for(let i = 0; i < SQUARE_COUNT; i++) {
    let square = document.createElement("img");
    square.src = "laughing_man.jpg";
    square.alt = "Catch the laughing man";
    square.className = "square";
    square.style.left = "225px";
    square.style.top = "175px";
    box.appendChild(square);
}

// generate a random RGB color
function getRandomColor() {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

Array.from(box.children).forEach((element) => {
    // Swap to Orochimaru.jpg on mouseover, revert on mouseout
    element.addEventListener("mouseover", () => {
        // Created if statement to change background color of first square instead of changing image
        if (element.id === "square") {
            element.style.backgroundColor = getRandomColor();
        } else {
            element.src = "Orochimaru.jpg";
        }
    });
    element.addEventListener("mouseout", () => {
        element.src = "laughing_man.jpg";
    });
        let dx= SPEED * (Math.random() *2-1);
        let dy= SPEED * (Math.random() *2-1)
        let x = parseInt(element.style.left);
        let y = parseInt(element.style.top);
        setInterval (()=>{
            if(x<=0 || x >= 450){
                dx *=-1;
                // changes border color when it hits left or right wall
                element.style.borderColor = getRandomColor();
            }
            if(y<=0 || y>=350){
                dy*=-1;
                // changes border color when it hits top or bottom wall
                element.style.borderColor = getRandomColor();
            }
                x=x+dx;
                y=y+dy;
            element.style.left = x+"px";
            element.style.top = y+"px";
        },TIMER_SPEED);
    }
);