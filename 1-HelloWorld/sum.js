const array = [1, 2 , 3 , 4 , 5];
let count = 0

const timer = setInterval(() => {
    count = count + 1
    console.log(array,"-", count)
    if (count === 5){
        clearInterval(timer)
    }


    
}, 2000)



