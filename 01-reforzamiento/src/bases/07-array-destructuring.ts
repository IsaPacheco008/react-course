
const characterNames = ['Gokú', 'Vegeta', 'Trunks']

const [ , , trunks ] = characterNames;
console.log({trunks}); 

const returnsArrayFn = ( ) => {
    return ['ABC', 123] as const;
}

const [letters, numbers] = returnsArrayFn();
console.log({letters, numbers});

const useState = (value: string) => {

    return [value, (newValue:string)=>{ console.log(newValue)}] as const;
    
}

const [name, setName] = useState('Isabella');
console.log({name});
setName('Catalina');

