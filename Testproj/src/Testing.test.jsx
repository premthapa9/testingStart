import { render, screen, within } from "@testing-library/react";

describe("Simple Testing using queryby", () => {
  test("Checking one", () => {
    render(<h1>One</h1>);
    const headingElement = screen.queryByText(/One/i);
    expect(headingElement).toBeInTheDocument();
    expect(screen.queryByText(/two/i)).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
  });
  test("getAllBy: multiple elements", () => {
    render(
      <ul>
        <li>Apple</li>
        <li>Banana</li>
        <li>Cherry</li>
      </ul>,
    );
    const lists = screen.getAllByRole("listitem");
    expect(lists).toHaveLength(3);
    expect(lists[0]).toHaveTextContent("Apple");
  });

  test("scoped queries", () => {
    render(
      <div>
        <nav>
          <a href="/">Home</a>
          <a href="/about">About</a>
        </nav>
        <footer>
          <a href="/privacy">Privacy</a>
        </footer>
      </div>,
    );

    // Get ALL links (3)
    expect(screen.getAllByRole("link")).toHaveLength(3);

    // Get only nav links (2)
    const nav = screen.getByRole("navigation");
    expect(within(nav).getAllByRole("link")).toHaveLength(2);
    expect(within(nav).getByText("About")).toBeInTheDocument();
  });
});
