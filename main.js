let rezult = document.querySelector(".el-js-input")


function appendToDisplay(val){
    rezult.value += val
}

function clearDisplay(){
    rezult.value = null
}

function calculate(){
    rezult.value = math.evaluate(rezult.value);
}