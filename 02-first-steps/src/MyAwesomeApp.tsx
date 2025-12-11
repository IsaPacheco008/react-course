import { CSSProperties } from "react";

const firstName = "Isabella";
const lastName = "Pacheco";
const favoriteGames= ["League of Legends", "Valorant", "CS:GO"];
const isActive = false;
const address = {
    zipCode: 'ABC-123',
    country: 'Canadá'
}

const myStyles : CSSProperties= {
    backgroundColor: "#fafafa",
    borderRadius: 20,
    padding: 10,
    marginTop: 20,
}

export function MyAwesomeApp() {

    return (
        <div data-testid="div-app">
            <h1 data-testid="first-name">{firstName}</h1>
            <h3>{lastName}</h3>
            <p className="mi-clase-favorita">{favoriteGames.join(", ")}</p>
            <p>{2+2}</p>

            <h1>{isActive ? "Activo" : "Inactivo"}</h1>
            <p style={myStyles}> { JSON.stringify(address)}</p>
        </div>
    )
}