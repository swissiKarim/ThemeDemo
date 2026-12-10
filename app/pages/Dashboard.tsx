import { useState } from 'react'

export default function Dashboard() {
  const [theme, setTheme] = useState<'Light' | 'Dark'>('Light')

  return (
    <div>
      <h1>ThemeDemo Dashboard</h1>
      <button data-testid="theme-light" onClick={() => setTheme('Light')}>
        Light
      </button>
      <button data-testid="theme-dark" onClick={() => setTheme('Dark')}>
        Dark
      </button>
      <p data-testid="theme-status">Theme: {theme}</p>
    </div>
  )
}
