import ThemeToggle from "../shared/ThemeToggle";

const Header = () => {
  return (
    <header className="bg-gray-800 dark:bg-gray-50 text-white dark:text-black p-4 flex items-center justify-between">
      <h1 className="text-2xl font-bold">Weather App</h1>
      <ThemeToggle />
    </header>
  );
};

export default Header;
