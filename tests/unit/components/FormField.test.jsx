import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FormField from '../../../src/components/FormField'

describe('FormField', () => {
  test('shows a required marker and validation message', () => {
    render(
      <FormField
        label="Email"
        name="email"
        value=""
        onChange={jest.fn()}
        required
        error="Enter an email address."
      />,
    )

    expect(screen.getByText('Email *')).toBeInTheDocument()
    expect(screen.getByText('Enter an email address.')).toBeInTheDocument()
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
  })

  test('forwards typed changes to the supplied handler', async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()
    render(<FormField label="Name" name="name" value="" onChange={onChange} />)

    await user.type(screen.getByRole('textbox'), 'Sam')

    expect(onChange).toHaveBeenCalled()
    expect(onChange.mock.calls[0][0].target.name).toBe('name')
  })
})
