interface Person {
    firstName : string;
    lastName : string;
    age : number;
    address : Address
}

interface Address {
    city : string;
    zip : number;
    lat : number;
    lng : number;
}

const myself : Person = {
    firstName : 'Isabella',
    lastName : 'Pacheco',
    age : 23,
    address : {
        city : 'Bogota',
        zip : 123456,
        lat : 12.3456,
        lng : 65.4321
    }
}

console.log(myself);
// const sister = structuredClone(person);
// sister.firstName = 'Catalina';
// sister.lastName = 'Forero';
// sister.address.city = 'Medellin';

// console.log(person, sister);
