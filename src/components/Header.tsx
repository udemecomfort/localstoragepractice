import ToggleButton from "./ToggleButton";
import { useTheme } from "../context/ThemeContext";

const Header = () => {
  const { theme } = useTheme();

  return (
    <header>
      <h1>Current Theme: {theme}</h1>
      <ToggleButton />
    </header>
  );
};

export default Header;
