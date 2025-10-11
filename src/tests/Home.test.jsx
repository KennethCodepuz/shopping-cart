import { render, screen, waitFor, within } from "@testing-library/react";
import { test, expect, vi, describe, it, beforeEach } from "vitest";
import { MemoryRouter } from "react-router";
import userEvent from "@testing-library/user-event";
import Home from "../components/Home";

describe('UI test for the Home component', () => {
  test('Render Home Component correctly', async () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    )

    expect(screen.getByRole('heading')).toHaveTextContent('Welcome to Tiendaan!');

    expect(screen.getByText(/Your go-to destination for quality goods that make you feel good, look good, and live well./i)).toBeInTheDocument();
    
  })
})