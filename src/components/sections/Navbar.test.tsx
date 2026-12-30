import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import site from "../../data/site.json";
import { Navbar } from "./Navbar";

describe("Navbar", () => {
  it("shows only the clickable logo linking to the home page", () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>,
    );

    // Clicking the logo should take visitors back to the home page
    const homeLink = screen.getByRole("link", {
      name: `${site.siteName} — Home`,
    });
    expect(homeLink).toHaveAttribute("href", "/");

    // The header should show the logo image without separate "HPC NZ" text
    const logo = screen.getByAltText(`${site.siteName} logo`);
    expect(homeLink).toContainElement(logo);
    expect(screen.queryByText(site.shortName)).not.toBeInTheDocument();
  });
});
