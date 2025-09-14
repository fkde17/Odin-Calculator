const low_display = document.querySelector(".low-display")
const top_display = document.querySelector(".top-display")
const num  = document.querySelectorAll(".num")
const clickedKey = document.querySelectorAll('.key')
const imgKeys = document.querySelectorAll('.operation')
const equal = document.querySelector(".equal")
let operation = null;
let is_listening = false;
let answer= ""
const clear = document.querySelector("#clear")
const cancel = document.querySelector("#cancel")
const dot = document.querySelector(".dot")


const operations= {
  add: (a, b) => (a) + (b),
  subtract: (a, b) => (a) - (b),
  multiply: (a, b) => (a) * (b),
  divide: (a, b) => ((b) !== 0 ? (a) / (b) : "Error: Division by zero")
};

// Function to access and execute an operation based on the key
function performOperation(key, a, b) {
  if (operations[key]) {
    return operations[key](a, b);
  } else {
    return "Error: Invalid operation";
  }
}


// A loop that will add on the display every time a button is clicked on the pad
for (let nums of num){
  
  nums.addEventListener('click', function(e){
    // is_listening = true
    
    // if (is_listening){
      low_display.textContent  += e.target.textContent.trim()
     
    // }
    
  } )    
  }

// a function that will listen to the operation clicked on the pad
for (oper of imgKeys){
 // is_listening = false  disabling 
  oper.addEventListener("click", function(e){
      if (top_display.textContent.length!==0 && low_display.textContent!==0){ // If the user wants continuos operation and 
      // don't want to click the equal sign rather just the next operation 
        getResult()
        
      }else{
          top_display.textContent = low_display.textContent
          low_display.textContent=""
      }

    
    operation = e.target.getAttribute("id") // gets the tyep of the operation 
  })
}


//Listens every time the the dot is clicked on the pad
dot.addEventListener("click", function(e){
  if (!(low_display.textContent.includes("."))){ // Checks if the dot is previously inserted or not
    low_display.textContent += "."
  }
  
})


// The keyboard integration of the calculators
document.addEventListener("keyup", function(e){
    if((low_display.textContent)=== "Error: Invalid operation" 
    || low_display.textContent=== "Error: Division by zero"){ // if the current display is an error next time a number is clicked the error automatically eraser from the screen rather than being manually cancelled
      low_display.textContent=""
    }
    const key = String(e.key) // Holds the value of the clicked key
    if (key === "Backspace"){
      e.preventDefault()
    low_display.textContent= low_display.textContent.slice(0,-1)
    console.log(low_display.textContent)
    }else if(key === "Delete"){
      e.preventDefault()
      low_display.textContent=""
    }else if(/[0-9.]/.test(key)){ //Checks if the pressed key is either a number of adot
      if (!low_display.textContent.includes(".")|| key!=="."){
          low_display.textContent+= key
      }
      
    }else if(key ==="Enter"){
      if (top_display.textContent&& low_display.textContent)
            number1 = top_display.textContent
            number2= low_display.textContent
            top_display.textContent=""
            if (low_display.textContent.includes(".")|| top_display.textContent.includes(".")){
            answer =performOperation(operation,parseFloat(number1),parseFloat(number2))
            
            }else{
              answer =performOperation(operation,parseInt(number1),parseInt(number2))
          
            }
            
            if (String(answer).includes(".")){
              low_display.textContent = Math.round(answer*100)/100 // if the answer is decimal it rounds to the 2 digit decimal
            }else{
              low_display.textContent=answer
            }
                      

    }else if (low_display.textContent.length!==0){
      
      if(key === "/"){
      operation="divide"
      top_display.textContent = low_display.textContent
      low_display.textContent="" 
    }else if(key === "-"){
      operation = "subtract"
      top_display.textContent = low_display.textContent
      low_display.textContent="" 
    }else if (key === "*"){
      operation = "multiply"
      top_display.textContent = low_display.textContent
      low_display.textContent="" 
    }else if (key === "+"){
      operation = "add"
      top_display.textContent = low_display.textContent
      low_display.textContent="" }
    }
});


// The function that will let you clear the whole screen
function getScreenClear(){
  clear.addEventListener("click", function(e){
    low_display.textContent=""
  })
}

// Function that will you delete the last character 
function getCharPop(){
  cancel.addEventListener("click", function(e){
    low_display.textContent= low_display.textContent.slice(0,-1)
    console.log(low_display.textContent)
  })
}


//  The function that will actually perfrom the operation
function getResult(){
  equal.addEventListener("click", function(e){
  number1 = top_display.textContent
  number2= low_display.textContent
  top_display.textContent=""
  if (low_display.textContent.includes(".")|| top_display.textContent.includes(".")){
    answer =performOperation(operation,parseFloat(number1),parseFloat(number2))
  }else{
    answer =performOperation(operation,parseInt(number1),parseInt(number2))
  }
  
  if (String(answer).includes(".")){
    console.log("hi")
    low_display.textContent = Math.round(answer*100)/100
  }else{
    console.log("hi")
    low_display.textContent=answer
  }
  
  
})
}

getCharPop()
getScreenClear()
getResult()