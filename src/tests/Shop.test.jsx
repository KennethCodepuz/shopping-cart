import { render, screen, waitFor } from "@testing-library/react";
import { test, expect, vi, describe, it, beforeEach } from "vitest";
import userEvent from "@testing-library/user-event";
import Shop from "../components/Shop";

describe('Test UI for Shop component <Shop />', () => {
  test('Shows correct heading', () => {
    render(<Shop />);

    expect(screen.getByRole('heading')).toHaveTextContent('Shop Page!');
  });
})