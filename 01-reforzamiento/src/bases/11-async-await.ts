import { GiphyRandomResponse } from "../data/giphy.response";

const API_HEY= 'I85TEePbRQd9XfXEQwCZR3MFk5PoFpjO';

const createImageInsideDOM = (url : string) => {
    const img = document.createElement('img');
    img.src= url;
    document.body.append(img);
}

const getRandomGifUrl = async (): Promise<string> =>{
    const response = await fetch(`https://api.giphy.com/v1/gifs/random?api_key=${API_HEY}`);
    const {data}: GiphyRandomResponse = await response.json();
    return data.images.original.url;
}

getRandomGifUrl().then(createImageInsideDOM);