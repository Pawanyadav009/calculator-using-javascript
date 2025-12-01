let input = document.querySelector('#input')

function setvalue(val){
    input.value += val
}

function setop(op){

    


    let i=input.value.length-1;
    let j= input.value[i]
    if(j=='+' || j=='-' || j=='*' || j=='/' || j=='%'){
        if(input.value==""){
        input.value = '0'
    }
        input.value = input.value.slice(0,i);
        input.value += op;
    }
    else{
        if(input.value==""){
        input.value = '0'
    }
    input.value += op;
    }
}

function calculate(){
    let value = input.value;
    let result = eval(value)
    input.value = result;
    console.log(input.value.length)
}

function clr(){
    input.value ="";
}

function slc(){
    let i=input.value.length-1;

    input.value = input.value.slice(0,i)
    }