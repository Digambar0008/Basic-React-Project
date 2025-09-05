import { useEffect, useState } from 'react'
import './App.css'
import Card from './Components/Card.jsx'
import ThemeBtn from './Components/ThemeBtn.jsx';

function App() {
  const [themeMode, setThemeMode] = useState('light');

  const lightTheme = () => setThemeMode("light");
  const darkTheme = () => setThemeMode("dark");

  useEffect(() => {
    const html = document.querySelector('html');
    html.classList.remove("light", "dark");
    html.classList.add(themeMode);
  }, [themeMode]);

  return (
    <div className= ' flex flex-wrap items-center justify-center p-4 bg-gray-100 dark:bg-gray-900'>
      
      {/* Theme Toggle */}
      <div className='w-full flex justify-end p-4'>
        <ThemeBtn themeMode={themeMode} lightTheme={lightTheme} darkTheme={darkTheme} />
      </div>

      {/* Card */}
      <Card themeMode={themeMode} />
      
    </div>
  )
}

export default App;
