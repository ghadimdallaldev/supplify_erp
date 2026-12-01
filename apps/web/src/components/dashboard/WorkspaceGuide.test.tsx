import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { WorkspaceGuide } from './WorkspaceGuide'

vi.mock('react-i18next', () => ({ useTranslation: () => ({ t: (key: string) => key }) }))

const steps = [
  { id: 'catalog', to: '/app/products' },
  { id: 'orders', to: '/app/orders' },
]

function renderGuide(scope: string, firstRun = true) {
  return render(
    <MemoryRouter>
      <WorkspaceGuide
        key={scope}
        scope={scope}
        variant="supplier"
        steps={steps}
        firstRun={firstRun}
      />
    </MemoryRouter>
  )
}

afterEach(() => {
  cleanup()
  localStorage.clear()
})

describe('workspace guide', () => {
  it('resumes the next step after a skip and allows replay', () => {
    const firstVisit = renderGuide('user:tenant-a:supplier')
    expect(screen.getByRole('heading', { name: 'guide.steps.catalog.label' })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'guide.skip' }))
    firstVisit.unmount()

    renderGuide('user:tenant-a:supplier')
    expect(screen.getByRole('heading', { name: 'guide.steps.orders.label' })).toBeTruthy()
    fireEvent.click(screen.getByRole('link', { name: 'guide.visit' }))
    expect(screen.getByRole('status').textContent).toBe('guide.finished')
    fireEvent.click(screen.getByRole('button', { name: 'guide.replay' }))
    expect(screen.getByRole('heading', { name: 'guide.steps.catalog.label' })).toBeTruthy()
  })

  it('keeps dismissal scoped to the user, workspace and role', () => {
    const original = renderGuide('user:tenant-a:supplier')
    fireEvent.click(screen.getByRole('button', { name: 'guide.later' }))
    original.unmount()
    const returning = renderGuide('user:tenant-a:supplier')
    expect(screen.getByRole('button', { name: 'guide.open' })).toBeTruthy()
    returning.unmount()
    renderGuide('user:tenant-b:supplier')
    expect(screen.getByRole('heading', { name: 'guide.steps.catalog.label' })).toBeTruthy()
  })

  it('keeps returning users in their workspace until they choose to open the guide', () => {
    renderGuide('existing:user', false)
    expect(screen.queryByRole('progressbar')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'guide.open' }))
    expect(screen.getByRole('progressbar')).toBeTruthy()
    expect(screen.queryByText('guide.saved')).toBeNull()
  })
})
