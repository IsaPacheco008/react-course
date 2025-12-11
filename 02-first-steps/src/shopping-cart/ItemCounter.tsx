import { useState } from "react";
import styles from './ItemCounter.module.css'

interface ItemCounterProps {
    name: string;
    quantity?: number;
}


export const ItemCounter = ({name, quantity=1}: ItemCounterProps) => {

  const [count, setCount] = useState(quantity);
    const handleAdd = () => {
        setCount(count + 1);
    }
    const handleSubstract = () => {
        if(count > 1) {
            setCount(count - 1);
        }
    }
  return (
    <section 
    // style={{display: "flex", alignItems: "center", gap: "10px", marginTop:10}}
    className={styles.itemRow}
    >
     <span className={styles["item-text"]}
     style={{color: count ===1 ? "red" : "black"}}
     >{name}</span>
     <button onClick={handleSubstract}>-1 </button>
     <span>{count}</span>
     <button onClick={handleAdd}>+1</button>
    </section>
  )
}
