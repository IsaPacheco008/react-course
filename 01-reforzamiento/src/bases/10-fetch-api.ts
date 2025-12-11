import { GiphyRandomResponse } from "../data/giphy.response";

const API_HEY= 'I85TEePbRQd9XfXEQwCZR3MFk5PoFpjO';


const myRequest= fetch(`https://api.giphy.com/v1/gifs/random?api_key=${API_HEY}`);

myRequest.then( (response)=> {
    response.json().then(({data} : GiphyRandomResponse)=> {
        const imageUrl= data.images.original.url;
        createImageInsideDOM(imageUrl);
    })
}).catch( (err)=> {
    console.error(err)
}).finally(()=> {
    console.log('finally')
})


const createImageInsideDOM = (url : string) => {
    const img = document.createElement('img');
    img.src= url;
    document.body.append(img);
}