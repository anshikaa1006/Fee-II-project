import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FormInput from '../../../src/components/FormInput'

describe('FormInput', () => {
  test('associates an error message with the invalid input', () => {
    render(
      <FormInput
        label="UPI ID"
        name="upiId"
        value=""
        onChange={jest.fn()}
        error="Enter a valid UPI ID."
        required
      />,
    )

    expect(screen.getByRole('textbox', { name: 'UPI ID *' })).toHaveAttribute(
      'aria-describedby',
      'upiId-error',
    )
    expect(screen.getByText('Enter a valid UPI ID.')).toHaveAttribute('id', 'upiId-error')
  })

  test('forwards input changes and configured input attributes', async () => {
    const user = userEvent.setup()
    const onChange = jest.fn()
    render(
      <FormInput
        label="Code"
        name="code"
        value=""
        onChange={onChange}
        placeholder="Enter code"
        inputMode="text"
        maxLength={10}
      />,
    )

    await user.type(screen.getByRole('textbox', { name: 'Code' }), 'V')

    expect(onChange).toHaveBeenCalled()
    expect(screen.getByRole('textbox')).toHaveAttribute('maxLength', '10')
    expect(screen.getByRole('textbox')).toHaveAttribute('inputMode', 'text')
  })
})
