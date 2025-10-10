import { render, screen, waitFor, within } from "@testing-library/react";
import { test, expect, vi, describe, it, beforeEach } from "vitest";
import { MemoryRouter } from "react-router";
import userEvent from "@testing-library/user-event";
import App from "../App";

describe('fetching data', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  })

  test('successfully fetch data', async () => {
    global.fetch = vi.fn(() => 
      Promise.resolve({
        json: () => Promise.resolve({ title: 'success!'})
      })
    )

    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    )

    await waitFor(() => 
      expect(screen.getByText(/success!/i)).toBeInTheDocument()
    )

    expect(global.fetch).toHaveBeenCalledTimes(1);
  })

  test('failed api call test', async () => {
    global.fetch = vi.fn(() => Promise.reject('Api call failed'))

    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    )

    await waitFor(() => 
      expect(screen.getByText(/failed/i)).toBeInTheDocument()
    )

    expect(global.fetch).toHaveBeenCalledTimes(1);
  })

  afterEach(() => {
  vi.restoreAllMocks();
});
})