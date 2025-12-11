import { fireEvent, render, screen } from '@testing-library/react';
import {describe, test, expect} from 'vitest';
import { ItemCounter } from './ItemCounter';

describe ('ItemCounter', () => {
    test('should render with default values', ()=>{

        const name= 'Test item'
        render(<ItemCounter name={name} />)
        screen.debug();
        expect(screen.getByText(name)).toBeDefined();
        expect(screen.getByText(name)).not.toBeNull()
    })
    test('should render with custom quantity', ()=>{

        const name= 'Control de nintendo'
        const quantity= 10;
        render(<ItemCounter name={name} quantity={quantity} />)
        screen.debug();
        expect(screen.getByText(quantity)).toBeDefined();
        expect(screen.getByText(quantity)).not.toBeNull()
    })

    test('should increase count when +1 button is pressed', ()=> {
        render(<ItemCounter name='Control de nintendo' quantity={1}/>)
        screen.debug();
        const [, buttonAdd] = screen.getAllByRole('button');
        fireEvent.click(buttonAdd)
        expect(screen.getByText(2)).toBeDefined();
    })

    test('should decrease count when -1 is pressed', ()=>{

        render(<ItemCounter name= 'test' quantity={5}/>)

        const [buttonSubstract]= screen.getAllByRole('button')
        fireEvent.click(buttonSubstract)

        expect(screen.getByText(4)).toBeDefined();
    })

    test('should not decrese when -1 button is pressed and quantity is 1', ()=>{

        render(<ItemCounter name='test' quantity={1}/>)

        const [buttonSubstract]= screen.getAllByRole('button')
        fireEvent.click(buttonSubstract);
        expect(screen.getByText(1)).toBeDefined()
    })

    test('should hange to red when count is 1', ()=> {

        const quantity= 1;
        const name= 'test color'
        render(<ItemCounter name= {name} quantity={quantity}/>);
        const itemText = screen.getByText(name)
        expect(itemText.style.color).toBe('red')
    })

    test('should change to black when count is greater than 1', ()=>{
        const quantity=2
        const name= 'test color'
        render(<ItemCounter name={name} quantity={quantity}/>)
        const itemText = screen.getByText(name)
        expect(itemText.style.color).toBe('black')
    })
})