function getUserID() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(1);
        }, 1000);
    });
}

function getUserDetails(id) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                id: id,
                name: "Rudraksha"
            });
        }, 1000);
    });
}

function getTitle(title) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                id: 1,
                title: title
            });
        }, 1000);
    });
}

function getBody(title, body) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                id: 1,
                title: title,
                body: body
            });
        }, 1000);
    });
}

async function test() {
    const id = await getUserID();
    const details = await getUserDetails(id);
    console.log(details);
}

test();
console.log(5);