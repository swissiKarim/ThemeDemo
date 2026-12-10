import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Dashboard from '../pages/Dashboard'

describe('Dashboard', () => {
  it('renders without login and shows theme-status', () => {
    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>,
    )
    expect(screen.getByTestId('theme-status')).toBeInTheDocument()
    expect(screen.getByTestId('theme-status').textContent).toBe('Theme: Light')
  })

  it('has theme-light and theme-dark buttons', () => {
    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>,
    )
    expect(screen.getByTestId('theme-light')).toBeInTheDocument()
    expect(screen.getByTestId('theme-dark')).toBeInTheDocument()
  })
})
