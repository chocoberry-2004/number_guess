//UI

// group data declaration with one key word and comma

// const var1, var2, var3;

const minNum = document.querySelector(".minnumber"),
    maxNum = document.querySelector(".maxnumber"),
    getGameForm = document.getElementById("gameform"),
    getInput = document.querySelector("#guessnumber"),
    getBtn = document.querySelector("#btn"),
    message1 = document.querySelector(".message1"),
    message2 = document.querySelector(".message2");



const min = 1,
    max = 10,
    winningNum = random_num(min,max);

let gameLeft = 3;

minNum.textContent = min;
maxNum.innerText = max;

getBtn.addEventListener("click", function(e){
    e.preventDefault();

    let guess = parseInt(getInput.value);

    if (guess < min || guess > max || isNaN(guess))
    {
        setMessage2(`Please Enter number between ${min} and ${max}`,"red");

        // message2.textContent = `Please Enter number between ${min} and ${max}`;

        getInput.value = "";
        getInput.focus();
    }

        if (guess === winningNum)
        {
            // Game over Win

            // getInput.disabled = true;
            // getInput.style.borderColor = "green";

            // setMessage1(`Your guess ${guess} is correect. You Won`,"green");

            // message1.innerText = `Your guess ${guess} is correect. You Won`;
            // message1.style.color = "green";

            // play again

            // getBtn.value = "Play Again";

            gameOver(true,`Your guess ${guess} is correect. You Won`);
        }

        else
        {
            gameLeft -= 1;
            // Game lost

            console.log(gameLeft);

            if (gameLeft === 0)
            {
                // game over lose

                // getInput.disabled = true;
                // getInput.style.borderColor = "red";

                // disable button

                // setMessage1(`Game Over , You Lost, Correct number is : ${winningNum} !`,"red")

                // message1.innerText = `Game Over , You Lost, Correct number is : ${winningNum} !`;
                // message1.style.color = "red";

                // getBtn.value = "Play Again"; 

                gameOver(false,`Game Over , You Lost, Correct number is : ${winningNum} !`)

                // class

               
            }

            else
            {
                // continue game

                getInput.style.borderColor = "red";

                setMessage1(`${guess} is not correct , ${gameLeft} guess left.`,"blue")

                // message1.innerText = `${guess} is not correct , ${gameLeft} guess left.`;
                // message1.style.color = "blue";

                getInput.value = "";

                getInput.focus();
            }
            
        }

});

function setMessage1(msg,color)
{
    message1.textContent = msg;
    message1.style.color = color;
};



function setMessage2(msg,color)
{
    message2.textContent = msg;
    message2.style.color = color;

    setTimeout(function(){
        message2.textContent = "";

    }, 2000); // stop after one time
};

// setTimeout(callback_function, timer of min-second)

// setInterval (callback_function, timer of min-second) // to invoke the function again and again


function gameOver(won,msg)
{
    let color = won === true? "green": "red";

    getInput.disabled = true;

    getInput.style.borderColor = color;

    setMessage1(msg,color);

    getBtn.value = "Play Again";


    // for play again

    getBtn.className += " reload";
}

 
//  getBtn.className += " reload"; // className += " space + new-class-name"



// for event listening in new selector name use event-delegation

getGameForm.addEventListener("mousedown", function(e){
    e.preventDefault();

    if (e.target.classList.contains("reload"))
    {
        window.location.reload();
    }
});


// random winning number 

function random_num(min, max)
{
    let getrandom = Math.round(Math.random()*(max- min) + 1);
    return getrandom;
}

console.log(winningNum);