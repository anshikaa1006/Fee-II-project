import { render, screen } from '@testing-library/react'

function SmokeTest() {
  return <h1>VIBE test setup is ready</h1>
}

test('renders a component and supports jest-dom matchers', () => {
  render(<SmokeTest />)

  expect(
    screen.getByRole('heading', { name: 'VIBE test setup is ready' }),
  ).toBeInTheDocument()
})
