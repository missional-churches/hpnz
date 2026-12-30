import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Footer } from "./Footer";

describe("Footer", () => {
  it("shows an icon-only Google Maps button instead of the text link", () => {
    const { container } = render(<Footer />);

    // Make sure the old text link is no longer shown under the address
    expect(
      screen.queryByText(/navigate with google maps/i),
    ).not.toBeInTheDocument();

    // Check that the icon-only button links to Google Maps with a map pin icon
    const mapsLink = screen.getByRole("link", { name: "Google Maps" });
    expect(mapsLink).toHaveAttribute(
      "href",
      "https://maps.app.goo.gl/WWpYhYJzvtmxchVg9?g_st=ac",
    );
    expect(mapsLink.textContent).toBe("");
    expect(
      container.querySelector('svg[data-icon="map-location-dot"]'),
    ).toBeInTheDocument();

    // Check that the Instagram button links to the church Instagram profile
    const instagramLink = screen.getByRole("link", { name: "Instagram" });
    expect(instagramLink).toHaveAttribute(
      "href",
      "https://www.instagram.com/hamilton_pentecostal_church",
    );
  });
});
