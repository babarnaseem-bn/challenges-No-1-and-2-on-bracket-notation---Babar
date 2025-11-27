// Dot and Bracket Notation prac

const babar = {
    firstName: 'Babar',
    lastName: 'Naseem',
    age: 2025-1985,
    job: 'Computer Operator',
    frinds: ['Hammad', 'Mohsin', 'Siddique', 'Arshed']
}

console.log(babar);

console.log(babar.lastName);   // obtain of propery with dot notation
console.log(babar.age);


console.log(babar['age']);   // obtain of propery with bracket notation

let a = 'Babar'
let b = 'Naseem'

console.log(babar['firstName']);   

console.log([a+b]);   

babar['nationality'] = 'Pakistani'
babar['sect'] = 'Sunni'

// var naseem = prompt('what property you want from the object babar')

// console.log(babar[naseem]);

//challenge//

const friends = "Jonas has 3 friends,"
const bestFrind = " and his best frind is called Michael."

console.log([friends + bestFrind]); //Through bracket Notation

console.log(` "${friends} ${bestFrind}"` );      // Through concadination of variables 

const jonas1 = {
    firstFriend: 'Freed',
    secondFrind: "Hammad",
    bestFriend1: `"Jonas has 3 frinds, and his best frind is called Michael."`,
}

let bestFriend1 = prompt("How many jonas have and who is his best friend")

console.log(jonas1[bestFriend1])



// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>


const babar1 = {
    firstName: 'Babar',
    lastName: 'Naseem',
    birthYear: 1985,
    job: 'Computer Operator',
    frinds: ['Hammad', 'Mohsin', 'Siddique', 'Arshed'],
    calcAge: function (birthYear) {
        return 2025 - birthYear;
    }

}

console.log (babar1.calcAge(babar1.birthYear))
console.log (babar1['calcAge'] (babar1["birthYear"]))

const babar2 = {
    firstName: 'Babar',
    lastName: 'Naseem',
    birthYear: 1985,
    job: 'Computer Operator',
    frinds: ['Hammad', 'Mohsin', 'Siddique', 'Arshed'],
    calcAge: function (birthYear) {
        return 2025 - this.birthYear;
    }

}


console.log (babar2.calcAge ())
console.log (babar2['calcAge'] ())

//Challenge No. 2


const naseem = {};

naseem ['age'] = '46-years'
naseem ['profession'] = "teacher"
naseem ['drivingAuth'] = "driver's license"
naseem ['name'] = "Jonas"

console.log (naseem);

const challenge2 = `"${naseem['name']} is a ${naseem["age"]} old ${naseem["profession"]}, and he has a ${naseem["drivingAuth"]}"`;

console.log (challenge2);