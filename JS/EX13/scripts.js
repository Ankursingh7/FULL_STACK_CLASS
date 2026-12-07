const promise1 = Promise.resolve(3);
const promise2 = Promise.resolve(42);
const promise3 = Promise.resolve((resolve, reject) => {
    setTimeout(resolve, 100, "foo");
});


Promise.race( [promise1, promise2, promise3]).then((values) =>{
    console.log(values);
}).catch(err=>{
    console.log(err);
})