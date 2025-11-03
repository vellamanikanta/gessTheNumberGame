let textValue =document.getElementById("inputText");
let resultText=document.getElementById("result");


let randomNumber = Math.ceil(Math.random()*100);


function checkBtn(){
    let inputValue =parseInt(textValue.value);
    if(inputValue > randomNumber){
        resultText.textContent="Too High! try again";
        resultText.style.backgroundColor="red";
    }
        

    else if(inputValue<randomNumber){
        resultText.textContent="Too Low! try again";
        resultText.style.backgroundColor="red";
    }
    else if(inputValue===randomNumber){
        resultText.textContent="Congratulation you Guess the Number";
        resultText.style.backgroundColor="Green";
    }
    
    else{
        resultText.textContent="Please provide a valid number";
        resultText.style.backgroundColor="red";
    }


}
