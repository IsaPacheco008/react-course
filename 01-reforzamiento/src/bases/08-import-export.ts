import { heroes ,type Hero , Owner } from "../data/heroes.data"


const getHeroById = (id: number) : Hero => {
     const hero  = heroes.find((hero) => hero.id === id) ;
     if(!hero){
        throw new Error(`Hero not found with id ${id}` );
     }
     return hero;
}

export const getHeroesByOwner = (owner: Owner) : Hero[] => {
    const heroesByOwner = heroes.filter((hero) => hero.owner === owner);
    return heroesByOwner;
}

// console.log(getHeroById(2));


 