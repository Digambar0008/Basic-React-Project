export default function ThemeBtn({ themeMode, lightTheme, darkTheme }) {
  const toggled = themeMode === "dark";

  const handleToggle = () => {
    if (toggled) lightTheme();
    else darkTheme();
  };

  return (
    <div
      onClick={handleToggle}
      className={`w-14 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors border ${
        toggled ? "bg-blue-600" : "bg-gray-300"
      }`}
    >
      <div
        className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${
          toggled ? "translate-x-7" : ""
        }`}
      />
    </div>
  );
}
