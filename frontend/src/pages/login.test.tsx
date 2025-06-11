import React from 'react';
import LoginPage from './login';
import { render, fireEvent, cleanup, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { AuthProvider } from "../context/Authentication";

afterEach(cleanup);

// Mock useRouter:
jest.mock("next/router", () => ({
    useRouter() {
        return {
            query: { userType: "Applicant" },
            prefetch: () => null,
        };
    }
}));


test('tests to see if OnChange event setUsername and setPassword is working, rendering the \'value\'', () => {

    const { getByTestId } = render(<AuthProvider><LoginPage /></AuthProvider>);

    const usernameInput = (getByTestId("inputUsername") as HTMLInputElement);
    const passwordInput = (getByTestId("inputPassword") as HTMLInputElement);

    expect(usernameInput.value).toBe("");
    expect(passwordInput.value).toBe("");

    fireEvent.change(usernameInput, { target: { value: "andrew" } });
    expect(usernameInput.value).toBe("andrew");
    fireEvent.change(passwordInput, { target: { value: "password1" } });
    expect(passwordInput.value).toBe("password1");
});