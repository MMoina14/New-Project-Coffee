import React from "react";
import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import SearchBar from "../components/SearchBar.jsx";

describe("SearchBar Component", () => {
  test("renders search input", () => {
    render(<SearchBar />);
    expect(screen.getByPlaceholderText(/search/i)).toBeInTheDocument();
  });
});
