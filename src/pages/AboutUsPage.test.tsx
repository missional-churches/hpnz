import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { AboutUsPage } from "./AboutUsPage";

describe("AboutUsPage", () => {
  it("renders About Us heading and all main subsections", () => {
    render(
      <MemoryRouter>
        <AboutUsPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "About Us" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Our Story" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Our Mission" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Our Vision" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Our Pastor" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Leadership Team" }),
    ).toBeInTheDocument();
  });

  it("renders Pastor Jose Abraham, elder, and placeholders for future leaders", () => {
    render(
      <MemoryRouter>
        <AboutUsPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { level: 3, name: "Pastor Jose Abraham" }),
    ).toBeInTheDocument();
    expect(
      screen.getByAltText(/Pastor Jose Abraham and his wife/i),
    ).toBeInTheDocument();
    expect(screen.getByText("Br. Saju Mathai and Family")).toBeInTheDocument();
    expect(screen.getAllByText("Name coming soon").length).toBeGreaterThan(0);
    expect(screen.getByText("Chairman")).toBeInTheDocument();
    expect(screen.getByText("Saju Mathai")).toBeInTheDocument();
    expect(screen.getByText("Secretary")).toBeInTheDocument();
    expect(screen.getByText("Stefin K Francis")).toBeInTheDocument();
    expect(screen.getByText("Treasurer")).toBeInTheDocument();
    expect(screen.getByText("John Samuel")).toBeInTheDocument();
    expect(screen.getByText("PRO")).toBeInTheDocument();
    expect(screen.getByText("Libin Babu")).toBeInTheDocument();
    expect(screen.queryByText("Joint Secretary")).not.toBeInTheDocument();
    expect(screen.getByText("Ministry & Other Leaders")).toBeInTheDocument();
  });

  it("uses About Us link pointing to /about-us in navigation", () => {
    render(
      <MemoryRouter>
        <AboutUsPage />
      </MemoryRouter>,
    );

    const aboutLinks = screen.getAllByRole("link", { name: "About Us" });
    expect(aboutLinks.length).toBeGreaterThan(0);
    for (const link of aboutLinks) {
      expect(link).toHaveAttribute("href", "/about-us");
    }
    expect(
      screen.queryByRole("link", { name: /^Team$/i }),
    ).not.toBeInTheDocument();
  });
});
