async function getUserID(){
    return new Promise((resolve, reject)=>{
        setTimeout(()=>{
            return resolve(1);
        }, 1000);
    });
}
async function getUserDetails(id){
    return new Promise((resolve, reject) =>{
        return resolve({
            id:1,
            name:"ABCD"
        });
    }, 1000);
};
async function test() {
    let id = await getUserID();
    let details = await getUserDetails(id);
    console.log(details);
}
test();
console.log(5);
