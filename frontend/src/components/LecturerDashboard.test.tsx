import React from 'react';
import LecturerDashboard from "../components/LecturerDashboard";
import { render, fireEvent, cleanup, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { AuthProvider } from "../context/Authentication";



// code inspired from https://stackoverflow.com/questions/76858797/error-invariant-expected-app-router-to-be-mounted-why-this-happened-when-using
// Mock useRouter:
jest.mock("next/router", () => ({
    useRouter() {
        return {
            prefetch: () => null
        };
    }
}));


test('tests to see if OnChange event handleSearch is working, rendering the \'value\' with search input', () => {

    const { getByLabelText, getByTestId, getByText } = render(<AuthProvider><LecturerDashboard /></AuthProvider>);

    const searchInput = (getByTestId("search") as HTMLInputElement);

    expect(searchInput.value).toBe("");

    fireEvent.change(searchInput, { target: { value: "COSC2648" } });
    expect(searchInput.value).toBe("COSC2648");

});