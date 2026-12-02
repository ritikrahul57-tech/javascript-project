const input = document.getElementById("input")

function reversestring(str){
    return str.split("").reverse().join("")

}



function check(){
    const value = input.value
    const reverse = reversestring(value)
    
    if (value === reverse){
        alert("P A L I N D R O M E")
    }
    else {
        alert("Not today")
    }

    input.value = ""

}

console.log("hello world")