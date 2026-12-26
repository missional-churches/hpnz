import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { MinistriesPage } from "./MinistriesPage";

describe("MinistriesPage", () => {
  it("renders clickable cards linking to every ministry detail page", () => {
    render(
      <MemoryRouter>
        <MinistriesPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "Our Church Ministries" }),
    ).toBeInTheDocument();

    const expectedLinks = [
      { title: "Kids Ministry – Sunday School", href: "/kids" },
      { title: "Youth Ministry – Youth Meetings", href: "/youth" },
      { title: "Women's Ministry", href: "/womens" },
      { title: "Men's Ministry", href: "/mens" },
      { title: "Outreach Programs", href: "/outreach" },
      { title: "Seniors Ministry", href: "/seniors" },
      { title: "Bible Study", href: "/bible-study" },
    ];

    for (const item of expectedLinks) {
      const heading = screen.getByRole("heading", {
        level: 2,
        name: item.title,
      });
      const cardLink = heading.closest("a");
      expect(cardLink).toHaveAttribute("href", item.href);
    }
  });

  it("removes Gents and Ladies labels in favor of Men's and Women's Ministry", () => {
    render(
      <MemoryRouter>
        <MinistriesPage />
      </MemoryRouter>,
    );

    expect(screen.queryByText(/gents/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/ladies/i)).not.toBeInTheDocument();
  });

  it("keeps All Ministries out of the header dropdown navigation", () => {
    render(
      <MemoryRouter>
        <MinistriesPage />
      </MemoryRouter>,
    );

    expect(
      screen.queryByRole("menuitem", { name: /all ministries/i }),
    ).not.toBeInTheDocument();
  });

  it("renders Font Awesome social brand icons in the footer", () => {
    const { container } = render(
      <MemoryRouter>
        <MinistriesPage />
      </MemoryRouter>,
    );

    for (const brand of ["whatsapp", "instagram", "youtube", "facebook-f"]) {
      const icon = container.querySelector(`svg[data-icon="${brand}"]`);
      expect(icon).toBeInTheDocument();
    }
  });
});
