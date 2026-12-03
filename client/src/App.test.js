import { render, screen, waitFor } from "@testing-library/react";
import axios from "axios";
import App from "./App";

jest.mock("axios");

test("renders the blog application", async () => {
  axios.get.mockResolvedValue({ data: [] });

  render(<App />);

  expect(
    screen.getByRole("heading", { name: /ideas worth sharing/i })
  ).toBeInTheDocument();

  await waitFor(() => {
    expect(axios.get).toHaveBeenCalledWith(
      "http://localhost:5000/posts"
    );
  });
});
