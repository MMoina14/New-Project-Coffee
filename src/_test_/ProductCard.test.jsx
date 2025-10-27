import React from "react";
import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import ProductCard from "../components/ProductCard.jsx";

describe("ProductCard Component", () => {
  test("renders product name and price", () => {
    render(<ProductCard name="Test Product" price={99.99} />);
    
    expect(screen.getByText(/test product/i)).toBeInTheDocument();
    expect(screen.getByText(/\$?99\.99/)).toBeInTheDocument();
  });
});
