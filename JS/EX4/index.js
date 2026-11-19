var myObj = {
	name:"GLA",
	location:"Mathura",
	displayName: showName
};

console.log(myObj.name);
console.log(myObj["location"]);

function showName(){
	console.log( myObj["name"] );
}

myObj.displayName();