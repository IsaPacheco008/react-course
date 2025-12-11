import { ItemCounter } from "./shopping-cart/ItemCounter";

interface ItemInCart {
    productName: string;
    quantity: number;
}

const itemsInCart: ItemInCart[] = [
    {productName: "Nintendo switch 2", quantity: 1},
    {productName: "PlayStation 5", quantity: 2},
    {productName: "Xbox Series X", quantity: 5},
]
export function FirstStepsApp() {
    return (
        <>
            <h1>Carrito de compras</h1>
            { itemsInCart.map(({productName, quantity}) => (<ItemCounter key={productName} name={productName} quantity={quantity} />))}
            </>
            
    )
}