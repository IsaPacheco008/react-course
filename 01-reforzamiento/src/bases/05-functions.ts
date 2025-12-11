interface User {
    uid : string;
    username : string;
}
function greet (name : string): string{
    return `Hello ${name}`;
}

const greet2 = (name : string): string => `Hello ${name}`;


const message = greet('Isabella');
const message2 = greet2('Catalina');
console.log(message, message2);

function getUser(): User{
    return {
    uid:'ABC-123',
    username:'Isabella'
    };
}

const getUser2 = (): User => ({
        uid:'ABC-123',
        username:'Isabella'
    });

const user = getUser();  
const user2 = getUser2();
console.log(user, user2);

const myNumbers : number[] = [1,2,3,4,5];

// myNumbers.forEach(function (value : number){
//     console.log({value});
// })

myNumbers.forEach((value : number) => console.log({value}));

// myNumbers.forEach(console.log)