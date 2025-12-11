
const myPromise = new Promise<number>((resolve, reject)=>{

    setTimeout(()=>{
        //! Yo quiero mi dinero !!
        // resolve(100);
        reject('No tengo dinero');
    },2000) // 2 segundos
})

myPromise.then( (myMoney)=> {
    console.log(`tengo mi dinero ${myMoney}`);
})
.catch( reason => console.warn(reason))
.finally(()=> console.log('seguir con mi vida'))