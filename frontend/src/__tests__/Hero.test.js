import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import Hero from "../pages/home/Hero";
import Navbar from "../components/layout/Navbar";
import StockChart from "../components/charts/StockChart";
import api from "../services/api";

jest.mock("../services/api", () => ({
    __esModule: true,
    default: {
        get: jest.fn(),
        post: jest.fn(),
    },
    BACKEND_URL: "http://localhost:3002",
    DASHBOARD_URL: "http://localhost:3001",
}));
jest.mock(
    "react-router-dom",
    () => ({
        Link: ({ to, children, ...props }) => (
            <a href={to} {...props}>
                {children}
            </a>
        ),
    }),
    { virtual: true }
);
jest.mock("react-chartjs-2", () => ({
    Line: ({ data }) => <div data-testid="mock-line-chart">{data.datasets[0].label}</div>,
}));

describe("Frontend Landing Components", () => {
    test("renders Hero heading and signup call to action", () => {
        render(<Hero />);
        expect(screen.getByText("Invest in Everything")).toBeInTheDocument();
        expect(screen.getByRole("link", { name: /signup now/i })).toHaveAttribute("href", "/signup");
    });

    test("renders Navbar navigation links", () => {
        render(<Navbar />);
        expect(screen.getByRole("link", { name: /signup/i })).toHaveAttribute("href", "/signup");
        expect(screen.getByRole("link", { name: /login/i })).toHaveAttribute("href", "/login");
        expect(screen.getByRole("link", { name: /about/i })).toHaveAttribute("href", "/about");
    });

    test("renders StockChart data and handles API error", async () => {
        api.get.mockResolvedValueOnce({
            data: { quotes: [{ date: "2026-01-01T00:00:00.000Z", close: 2500 }] },
        });

        render(<StockChart symbol="RELIANCE.NS" />);
        await waitFor(() => {
            expect(screen.getByTestId("mock-line-chart")).toHaveTextContent("RELIANCE.NS (NSE)");
        });

        api.get.mockRejectedValueOnce(new Error("Network Error"));
        render(<StockChart symbol="TCS.NS" />);
        await waitFor(() => {
            expect(screen.getByText(/market data currently unavailable/i)).toBeInTheDocument();
        });
    });
});
