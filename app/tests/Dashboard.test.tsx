import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import Dashboard from '../pages/Dashboard'

describe('Dashboard', () => {
  it('has theme-light and theme-dark buttons', () => {
    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>,
    )
    expect(screen.getByTestId('theme-light')).toBeInTheDocument()
    expect(screen.getByTestId('theme-dark')).toBeInTheDocument()
  })

  it('renders without login and shows theme-status with initial text Theme: Light', () => {
    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>,
    )
    expect(screen.getByTestId('theme-status')).toBeInTheDocument()
    expect(screen.getByTestId('theme-status').textContent).toBe('Theme: Light')
  })

  it('clicking dark button changes status to Theme: Dark without reload', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>,
    )
    await user.click(screen.getByTestId('theme-dark'))
    expect(screen.getByTestId('theme-status').textContent).toBe('Theme: Dark')
  })

  it('clicking light button after dark resets status to Theme: Light without reload', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>,
    )
    await user.click(screen.getByTestId('theme-dark'))
    expect(screen.getByTestId('theme-status').textContent).toBe('Theme: Dark')
    await user.click(screen.getByTestId('theme-light'))
    expect(screen.getByTestId('theme-status').textContent).toBe('Theme: Light')
  })
})
