import { render, screen } from "@testing-library/react";
import { Button } from "../Button";

describe("Button", () => {
  it("renders children", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole("button", { name: "Click me" })).toBeInTheDocument();
  });

  it("applies Campus Moderne variants", () => {
    const { rerender } = render(<Button variant="gold">Gold</Button>);
    expect(screen.getByRole("button")).toHaveClass("bg-tertiary-fixed-dim");

    rerender(<Button variant="coral">Corail</Button>);
    expect(screen.getByRole("button")).toHaveClass("bg-secondary-container");

    rerender(<Button variant="danger">Danger</Button>);
    expect(screen.getByRole("button")).toHaveClass("bg-error");
  });

  it("disables while loading", () => {
    render(<Button isLoading>Loading</Button>);
    expect(screen.getByRole("button")).toBeDisabled();
    expect(screen.getByRole("button")).toHaveAttribute("aria-busy", "true");
  });
});
