const person = {
    name : 'tony',
    age : 45,
    key : 'Ironman',
}

const {name: ironmanName, age, key} = person;
console.log({ironmanName, age, key});

interface Hero {
    name: string;
    age: number;
    key: string;
    rank?: string;
}

const useContext = ({name, age, key, rank = 'sin rango'} : Hero) => {
    return {
        keyName: key,
        user: {
            age,
            name},
        rank:rank
    }
}

const {keyName, user: {name}, rank} = useContext(person);
console.log(keyName, name, rank);