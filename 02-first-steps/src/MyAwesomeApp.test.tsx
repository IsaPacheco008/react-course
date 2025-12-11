import { describe,  expect,  test } from "vitest";
import { render , screen} from "@testing-library/react";
import { MyAwesomeApp } from "./MyAwesomeApp";


describe('MyAwesomeApp', () => {
    test('should render first name and last name', () => {
        const {container}= render(<MyAwesomeApp />);

        const h1= container.querySelector('h1');
        const h3= container.querySelector('h3');
        
        expect(h1?.innerHTML).toContain('Isabella');
        expect(h3?.innerHTML).toContain('Pacheco');
    });
    test('should render first name and last name - screen ', () => {
        render(<MyAwesomeApp />);
        screen.debug();
        // const h1 = screen.getByRole('heading', {level: 1});
        // const h3 = screen.getByRole('heading', {level: 3});
        
        const h1= screen.getByTestId('first-name');
        expect(h1.innerHTML).toContain('Isabella')

    });

    test('should match snapshot', ()=>{
         const {container}= render(<MyAwesomeApp/>)
         expect(container).toMatchSnapshot();
    })

    test('should match snapshot', ()=>{
        render(<MyAwesomeApp/>)
        expect(screen.getByTestId('div-app')).toMatchSnapshot();
    })
});