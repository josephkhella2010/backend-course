import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import PropTypes from "prop-types";

// A fake component for testing the UI without connecting to Firebase.
const FakeLogin = ({ user }) => {
  if (user) {
    return (
      <div>
        <h3>{user.displayName}</h3>
        <p>{user.email}</p>
        <button>Sign out</button>
        <button>Fetch secure data</button>
      </div>
    );
  }

  return (
    <div>
      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Password" />
      <button>Google login</button>
      <button>GitHub login</button>
    </div>
  );
};

FakeLogin.propTypes = {
  user: PropTypes.shape({
    displayName: PropTypes.string,
    email: PropTypes.string
  })
};
describe("Login UI", () => {
  it("shows login buttons when no user is logged in", () => {
    render(<FakeLogin />);
    expect(screen.getByText("Google login")).toBeInTheDocument();
    expect(screen.getByText("GitHub login")).toBeInTheDocument();
  });

  it("hides login buttons when a user is logged in", () => {
    const fakeUser = { displayName: "Ada", email: "ada@test.com" };
    render(<FakeLogin user={fakeUser} />);
    expect(screen.queryByText("Google login")).not.toBeInTheDocument();
    expect(screen.queryByText("GitHub login")).not.toBeInTheDocument();
  });

  it("shows the user display name when logged in", () => {
    const fakeUser = { displayName: "Ada", email: "ada@test.com" };
    render(<FakeLogin user={fakeUser} />);
    expect(screen.getByText("Ada")).toBeInTheDocument();
  });

  it("shows a sign-out button when logged in", () => {
    const fakeUser = { displayName: "Ada", email: "ada@test.com" };
    render(<FakeLogin user={fakeUser} />);
    expect(screen.getByText("Sign out")).toBeInTheDocument();
  });

  it("shows the fetch secure data button when logged in", () => {
    const fakeUser = { displayName: "Ada", email: "ada@test.com" };
    render(<FakeLogin user={fakeUser} />);
    expect(screen.getByText("Fetch secure data")).toBeInTheDocument();
  });

  it("shows email and password fields before login", () => {
    render(<FakeLogin />);
    expect(screen.getByPlaceholderText("Email")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Password")).toBeInTheDocument();
  });
});
