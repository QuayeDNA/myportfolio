import { MemoryRouter } from "react-router-dom";
import { NavLink } from "./NavLink";

export default {
  title: "NavLink",
  decorators: [
    (Story: () => React.ReactNode) => (
      <MemoryRouter initialEntries={["/"]}>
        <Story />
      </MemoryRouter>
    ),
  ],
};

export const Ghost = () => <NavLink to="/" variant="ghost">Home</NavLink>;
export const Pill = () => <NavLink to="/" variant="pill">Home</NavLink>;
