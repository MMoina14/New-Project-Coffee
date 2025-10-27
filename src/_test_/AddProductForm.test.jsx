import React from "react";
import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import AddProductForm from "../components/AddProductForm.jsx";

describe("AddProductForm Component", () => {
  test("renders form fields correctly", () => {
    render(<AddProductForm />);
    
    expect(screen.getByPlaceholderText(/name/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/description/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/origin/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/price/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /add product/i })).toBeInTheDocument();
  });
});
