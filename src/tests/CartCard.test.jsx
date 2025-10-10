import { describe, expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import CartCard from "../components/ui/CartCard";
import userEvent from "@testing-library/user-event";
import { useState } from "react";


function Wrapper() {
  const [cart, setCart] = useState([{ id: 1, title: "Clothes", quantity: 3, category: "mens" }]);
  return <CartCard product={cart[0]} setCart={setCart} />;
}


describe('test for CartCard component', () => {
  test('rendering the props correctly', () => {
    
    render(<CartCard product={{id: 1, title: 'Clothes', quantity: 3, category: 'mens'}}/>)

    expect(screen.getByTestId('CartCard-page')).toBeInTheDocument();

    expect(screen.getByText(/clothes/i)).toBeInTheDocument();
  })

  test('UI interactivity for component', async () => {
    const mockSetCart = vi.fn();

    render(<Wrapper />)

    const addButton = screen.getByRole('button', {name: /\+/})
    const minusButton = screen.getByRole('button', {name: /\-/})
    const quantity = screen.getByTestId('quantity')

    expect(quantity).toHaveValue('3')

    await userEvent.click(addButton);
    expect(quantity).toHaveValue('4')

    await userEvent.click(minusButton)
    expect(quantity).toHaveValue('3')
  })
})
