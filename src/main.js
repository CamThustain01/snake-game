const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");


//square (snake) variables
let column = 0;
let row = 0;
let directionX = 0;
let directionY = 1;
let nextDirectionX = 0;
let nextDirectionY = 1;

let gameOver = false;

//cell variables
const cellSize = 25;
const columns = canvas.width / cellSize;
const rows = canvas.height / cellSize;

const snake = [{ x: 8, y: 8 }, { x: 8, y: 7 }, { x: 8, y: 6 }, { x: 8, y: 5 }, { x: 8, y: 4 }, { x: 8, y: 3 }]; // head first


let previousTimestamp = null;    // Variable to store the timestamp of the previous frame                                     
let accumulatedTime = 0;                   
let tickInterval = 500;

function gameLoop(timestamp) {
    
    if (previousTimestamp == null) { // If this is the first frame, initialize previousTimestamp because there is no previous frame to compare to
        previousTimestamp = timestamp; 
    }

    const frameTime = Math.min(timestamp - previousTimestamp, 100); // Limit frame time to avoid large jumps (browser pauses, tab switching, etc.)

    previousTimestamp = timestamp;
    
    accumulatedTime += frameTime;
    
    if (accumulatedTime >= tickInterval && !gameOver) { 
        accumulatedTime -= tickInterval; 

        directionX = nextDirectionX; // Update the current direction to the next direction
        directionY = nextDirectionY; // Update the current direction to the next direction

        const head = snake[0];
        const nextColumn = head.x + directionX;
        const nextRow = head.y + directionY;
        
        const hitSelf = snake.some(segment => segment.x === nextColumn && segment.y === nextRow);
       
        // Check if the square has gone out of bounds and reverse direction if necessary
        if (nextColumn > columns - 1 || nextColumn < 0 || nextRow > rows - 1 || nextRow < 0 || hitSelf) {
            gameOver = true;
        }
        else{
           snake.unshift({ x: nextColumn, y: nextRow }); // Add new head position to the snake
           snake.pop(); // Remove the last segment of the snake to maintain its length
        }

    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);


    for (const segment of snake) {
        if (segment === snake[0]) {
            ctx.fillStyle = "red"; // Change color for the head
        } else {
            ctx.fillStyle = "blue"; // Change color for the body
        }

        ctx.fillRect(segment.x * cellSize, segment.y * cellSize, cellSize, cellSize);
    }

    requestAnimationFrame(gameLoop);
}

addEventListener("keydown", (e) => {

    if (gameOver) return; // Ignore input if the game is over

    switch(e.key) {
        case "ArrowUp":
            if (directionY === 1) break; // Prevent reversing direction
            nextDirectionX = 0;
            nextDirectionY = -1;
            break;
        case "ArrowDown":
            if (directionY === -1) break; // Prevent reversing direction
            nextDirectionX = 0;
            nextDirectionY = 1;
            break;
        case "ArrowLeft":
            if (directionX === 1) break; // Prevent reversing direction
            nextDirectionX = -1;
            nextDirectionY = 0;
            break;
        case "ArrowRight":
            if (directionX === -1) break; // Prevent reversing direction
            nextDirectionX = 1;
            nextDirectionY = 0;
            break;
    }
});

requestAnimationFrame(gameLoop);