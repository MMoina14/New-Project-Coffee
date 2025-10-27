import React from "react";
import { Link } from "react-router-dom";

export default function LandingPage() {
    return (
    <div>
      <h1>Welcome to Top Cofee</h1>
      <p>Your go-to store for world-wide coffee products!</p>
      <Link to="/products">Go To Product Showcase</Link>
    </div>
  );
}
