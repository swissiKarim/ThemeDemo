import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Dashboard from '../pages/Dashboard'

describe('App routing', () => {
  it('dashboard route renders theme-status element', () => {
    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <Dashboard />
      </MemoryRouter>,
    )
    expect(screen.getByTestId('theme-status')).toBeInTheDocument()
    expect(screen.getByTestId('theme-status').textContent).toBe('Theme: Light')
  })
})
