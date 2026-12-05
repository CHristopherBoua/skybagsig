import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Newsletter from "@/components/Newsletter";

describe("Newsletter", () => {
  it("signale une adresse invalide puis efface l'erreur à la saisie", async () => {
    const user = userEvent.setup();
    render(<Newsletter />);
    const input = screen.getByLabelText("Adresse e-mail");

    await user.type(input, "pas-un-email");
    await user.click(screen.getByRole("button", { name: "S'abonner" }));

    expect(screen.getByText("Saisissez une adresse e-mail valide.")).toBeInTheDocument();
    expect(input).toHaveAttribute("aria-invalid", "true");

    await user.type(input, "x");
    expect(input).toHaveAttribute("aria-invalid", "false");
  });

  it("refuse un champ vide", async () => {
    const user = userEvent.setup();
    render(<Newsletter />);
    await user.click(screen.getByRole("button", { name: "S'abonner" }));
    expect(screen.getByText("Saisissez une adresse e-mail valide.")).toBeInTheDocument();
  });

  it("confirme une adresse valide", async () => {
    const user = userEvent.setup();
    render(<Newsletter />);

    await user.type(screen.getByLabelText("Adresse e-mail"), "voyageur@example.com");
    await user.click(screen.getByRole("button", { name: "S'abonner" }));

    expect(screen.getByRole("status")).toHaveTextContent("Merci, c'est noté");
    expect(screen.queryByRole("button", { name: "S'abonner" })).not.toBeInTheDocument();
  });
});
