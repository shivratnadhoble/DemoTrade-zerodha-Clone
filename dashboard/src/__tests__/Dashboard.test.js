import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import WatchList from "../components/trading/WatchList";
import BuyActionWindow from "../components/trading/BuyActionWindow";
import GeneralContext from "../context/GeneralContext";
import api from "../services/api";

jest.mock("../services/api", () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
  },
  BACKEND_URL: "http://localhost:3002",
  FRONTEND_URL: "http://localhost:3000",
}));

jest.mock("react-chartjs-2", () => ({
  Doughnut: () => <div data-testid="mock-doughnut-chart" />,
}));

describe("Dashboard Components", () => {
  test("WatchList filters instruments by search query", () => {
    render(<WatchList />);
    const searchInput = screen.getByPlaceholderText(/search eg:infy/i);

    expect(screen.getByText("INFY")).toBeInTheDocument();
    expect(screen.getByText("TCS")).toBeInTheDocument();

    fireEvent.change(searchInput, { target: { value: "infy" } });
    expect(screen.getByText("INFY")).toBeInTheDocument();
    expect(screen.queryByText("TCS")).not.toBeInTheDocument();

    fireEvent.change(searchInput, { target: { value: "NONEXISTENT" } });
    expect(screen.getByText(/no instruments matching/i)).toBeInTheDocument();
  });

  test("BuyActionWindow validates input and submits order via API", async () => {
    const closeBuyWindow = jest.fn();
    const refreshPortfolio = jest.fn();
    api.post.mockResolvedValueOnce({ data: { message: "Order created successfully" } });

    render(
      <GeneralContext.Provider
        value={{
          closeBuyWindow,
          orderMode: "BUY",
          refreshPortfolio,
        }}
      >
        <BuyActionWindow uid="INFY" />
      </GeneralContext.Provider>
    );

    fireEvent.click(screen.getByRole("button", { name: /^buy$/i }));
    expect(screen.getByText(/please enter valid quantity/i)).toBeInTheDocument();
    expect(api.post).not.toHaveBeenCalled();

    fireEvent.change(screen.getByLabelText(/price/i), { target: { value: "1550" } });
    fireEvent.click(screen.getByRole("button", { name: /^buy$/i }));

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith("/newOrder", {
        name: "INFY",
        qty: 1,
        price: 1550,
        mode: "BUY",
      });
    });
    expect(refreshPortfolio).toHaveBeenCalled();
  });
});
