import { render, screen, within } from "@testing-library/react";
import { test, expect, vi, describe, it, beforeEach } from "vitest";
import { MemoryRouter } from "react-router";
import userEvent from "@testing-library/user-event";
import Header from "../components/Header";
import AppRoutes from "../routing/AppRoutes";

describe('UI Test for Header component <Header />', () => {
  test('Shows correct heading', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading')).toHaveTextContent('Tiendaan!');
  });

  test('Render navbar correctly', () => {
    render(
      <MemoryRouter>
        <Header cartCount={0} />
      </MemoryRouter>
    )

    const navBar = screen.getByRole('navigation');
    const listItem = screen.getAllByRole('listitem');

    expect(within(navBar).getByRole('list')).toBeInTheDocument();
    expect(listItem).toHaveLength(3);
    expect(listItem[0]).toHaveTextContent('Home');
    expect(listItem[1]).toHaveTextContent('Shop');
    expect(listItem[2]).toHaveTextContent('Cart(0)');
  })
})

describe('Routes matching url tests', () => {
  test('shop link goes to /shop', async () => {
    render(
      <MemoryRouter initialEntries={['/shop']}>
        <AppRoutes />
      </MemoryRouter>
    )

    expect(screen.getByTestId('shop-page')).toBeInTheDocument();
  })

  test('home link goes to root component', async () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>
    )

    expect(screen.getByTestId('home-page')).toBeInTheDocument();
  })

  test('cart link goes to /cart', async () => {
    render(
      <MemoryRouter initialEntries={['/cart']}>
        <AppRoutes />
      </MemoryRouter>
    )

    expect(screen.getByTestId('cart-page')).toBeInTheDocument();
  })
})