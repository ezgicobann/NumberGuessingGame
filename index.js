const minNumber = 50;
const maxNumber = 100;
const answer = Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber;

console.log(answer);

let attempts = 0;
let guess;
let running =true;

while(running == true){

    guess = window.prompt(`Guess a number between ${minNumber} - ${maxNumber}`);
    guess = Number(guess);
    
    if(isNaN(guess)){
        window.alert("Please enter a valid number");
    }
    else if(guess < minNumber || guess > maxNumber){
        window.alert("Please enter a number within the specified range.");
    }
    else{
        attempts++;
        if (guess < answer){
            window.alert("Too low! Try Again!");
        }
        else if(guess > answer){
            window.alert("Too high!, Try Again!");
        }
        else{
            window.alert(`Correct! The answer was ${answer}. It took you ${attempts} attempts`);
            running = false;
        }
    }

}