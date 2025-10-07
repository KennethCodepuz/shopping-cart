import { render, screen, within } from "@testing-library/react";
import { test, expect, vi, describe, it, beforeEach } from "vitest";
import { MemoryRouter } from "react-router";
import userEvent from "@testing-library/user-event";
import Home from "../components/Home";

describe('UI test for the Home component', () => {
  test('Render Welcome message correctly', () => {
    render(
      <Home />
    )

    expect(screen.getByRole('heading')).toHaveTextContent('Welcome to Tiendaan!');
  })
})