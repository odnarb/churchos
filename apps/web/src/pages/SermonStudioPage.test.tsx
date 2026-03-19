import { render, screen } from "@testing-library/react";
import React from "react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import { describe, expect, it } from "vitest";

vi.mock("../components/AppLink", () => ({
  AppLink: ({ children }: { children: React.ReactNode }) => <span>{children}</span>,
}));

import { SermonStudioPage } from "./SermonStudioPage";

describe("SermonStudioPage", () => {
  it("renders the sermon-first wedge and generated asset pipeline", () => {
    render(<SermonStudioPage navigate={() => undefined} />);

    expect(
      screen.getByText("Upload one sermon. Review the week. Publish with confidence."),
    ).toBeInTheDocument();
    expect(screen.getAllByText("Sermon Studio").length).toBeGreaterThan(0);
    expect(screen.getByText("Small Group Guide")).toBeInTheDocument();
    expect(screen.getAllByText(/scheduled/i).length).toBeGreaterThan(0);
  });

  it("regenerates and approves assets through the workflow", async () => {
    const user = userEvent.setup();

    render(<SermonStudioPage navigate={() => undefined} />);

    await user.clear(screen.getByLabelText("Title"));
    await user.type(screen.getByLabelText("Title"), "Faithful Presence in a Restless City");
    await user.click(screen.getByRole("button", { name: "Generate asset pack" }));

    expect(screen.getByText("Faithful Presence in a Restless City")).toBeInTheDocument();

    await user.click(screen.getAllByRole("button", { name: "Review" })[2]!);
    await user.click(screen.getByRole("button", { name: "Approve asset" }));

    expect(screen.getAllByText("Approved").length).toBeGreaterThan(1);
  });

  it("allows scheduling and publishing the selected asset", async () => {
    const user = userEvent.setup();

    render(<SermonStudioPage navigate={() => undefined} />);

    await user.click(screen.getAllByRole("button", { name: "Review" })[1]!);
    await user.selectOptions(screen.getByLabelText("Destination"), "youtube");
    await user.click(screen.getByRole("button", { name: "Schedule publish" }));

    expect(screen.getByText("Queued for release")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Mark published" }));

    expect(screen.getByText("Already published")).toBeInTheDocument();
  });

  it("records reviewer notes into the audit trail", async () => {
    const user = userEvent.setup();

    render(<SermonStudioPage navigate={() => undefined} />);

    await user.click(screen.getAllByRole("button", { name: "Review" })[2]!);
    await user.type(screen.getByLabelText("Reviewer note"), "Needs a tighter CTA before release.");
    await user.click(screen.getByRole("button", { name: "Hold for changes" }));

    expect(screen.getAllByText("Needs a tighter CTA before release.").length).toBeGreaterThan(0);
    expect(screen.getByText("sent back for changes")).toBeInTheDocument();
  });
});
