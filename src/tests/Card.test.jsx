import { getByRole, render, screen, waitFor, within } from "@testing-library/react";
import { test, expect, vi, describe, it, beforeEach } from "vitest";
import { MemoryRouter } from "react-router";
import userEvent from "@testing-library/user-event";
import Card from "../components/ui/Card";

describe('UI test for card component', () => {
  test('interactivity of buttons', async () => {
    const mockAdd = vi.fn()
    const mockSetCart = vi.fn()
    render(<Card item={{ id: 1, title: "Hat", price: "$10", rating: {rate: 3, count: 304}}} setCartCount={mockAdd} cart={[]} setCart={mockSetCart} />)

    expect(screen.getByTestId('product-card')).toBeInTheDocument();

    const button = screen.getByRole('button', {name: /Add to Cart/i});
    const addButton = screen.getByRole('button', {name: /\+/});
    const minusButton = screen.getByRole('button', {name: /\-/});
    const quantity = screen.getByTestId('quantity');

    expect(quantity).toHaveValue('1');

    await userEvent.click(button);
    expect(mockAdd).toHaveBeenCalledTimes(1);

    await userEvent.click(addButton);
    expect(quantity).toHaveValue('2')

    await userEvent.click(minusButton);
    expect(quantity).toHaveValue('1');
  })
})