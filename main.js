//first task
 let array0 = [1,2,3,4,5,6,7,8,9,10,11]
 let chet = []
 let nechet = []
 for(let i = 0; i < array0.length; i++){
array0[i] %2 == 0 ? chet.push(array0[i]) : ''
array0[i] %2 == 1 ? nechet.push(array0[i]) : ''
 }
console.log(chet);
console.log(nechet);


//second task
let array = []

for(let i = 0; i < Infinity; i++){
    let action = prompt('Введите команду')
    let command = action.split( ', ')
if(action == 'stop'){
    break
}else if(command[0] == 'add'){
    array.push(command[1])
}else if(command[0] == 'del' ){
    for(let i = 0; i < array.length; i++){
        array[i] == command[1] ? array.splice(i,1) : ''
    }
}
console.log(array);
}