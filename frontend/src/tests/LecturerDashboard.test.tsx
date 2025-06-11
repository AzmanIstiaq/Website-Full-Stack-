import React from 'react';
import LecturerDashboard from "../components/LecturerDashboard";
import { render, fireEvent, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom';
import { AuthProvider } from "../context/Authentication";

afterEach(cleanup);

// code inspired from https://stackoverflow.com/questions/76858797/error-invariant-expected-app-router-to-be-mounted-why-this-happened-when-using
// Mock useRouter:
jest.mock("next/router", () => ({
    useRouter() {
        return {
            query: { userType: "Lecturer" },
            prefetch: () => null,
        };
    }
}));

jest.mock("../context/Authentication", () => {
    const actual = jest.requireActual("../context/Authentication");
    return {
        ...actual,
        useAuth: () => ({
            user: {
                userID: 1,
                firstName: "Test",
                lastName: "Test",
                userName: "test",
                email: "test@example.com",
                password: "hashedpassword",
                userType: "Lecturer",
            },
            login: jest.fn(),
            logout: jest.fn(),
        }),
    };
});

jest.mock("../components/RankBarChart", () => {
    const MockedChart = () => <div>Mocked Chart</div>;
    MockedChart.displayName = "MockedChart"; // fixed a linting build error
    return MockedChart;
});


test('tests to see if OnChange event handleSearch is working, rendering the \'value\' with search input', () => {

    const { getByTestId } = render(<AuthProvider><LecturerDashboard /></AuthProvider>);

    const searchInput = (getByTestId("search") as HTMLInputElement);

    expect(searchInput.value).toBe("");

    fireEvent.change(searchInput, { target: { value: "COSC2648" } });
    expect(searchInput.value).toBe("cosc2648");

});