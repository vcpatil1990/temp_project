// function Welcome(){
// console.log("Welcome you all");
// }
// setTimeout(Welcome,4000);//4s=4000ms


// function sum(a,b){

//     console.log(a+b)
// }
// function result(a,b,sumbycallback){

//     sumbycallback(a,b);
// }
// result(1,2,sum);







// let age = 75;
// if (age >= 18) {
//     if (age >= 60) {
//         console.log("senior");
//     } else {
//         console.log("middle age");
//     }
// } else {
//     console.log("he is child");
// }





// for(let i=0;i<5;i++){
//    let str="";
//    for(let j=0;j<5;j++){
//     str=str+j;
//    }
//    console.log(str);
// }


//callback hell

// function getData(id,getnextData) {
//     setTimeout(() => {
//         console.log("data id", id);
//         if(getnextData){
//             getnextData();
//         }
//     }, 4000);
// }
// getData(1, () => {
//     console.log("getting data2....")
//     getData(2, () => {
//         console.log("getting data3....")
//         getData(3, () => {
//             console.log("getting data4....")
//             getData(4);
//         })
//     })
// })

// function getData(DataId) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data", DataId);
//             resolve("pass");
//         }, 4000);
//     });
// }
// async function getAllData() {
//     await  getData(1);
//     await  getData(2);
//     await  getData(3);
//     await  getData(4);
// }
// getAllData();





function loginuser(username, password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (username === 'admin' && password === '1234') {
                resolve('login succesful')
            } else {
                reject('login failed');
            }
        }, 3000);
    });
}

async function performlogin() {

    try {      
        console.log("Logging in...");
        const result = await loginuser('admin', '1234');
        console.log(result);
    } catch (error) {
        console.log(error);
    }
}

performlogin();










