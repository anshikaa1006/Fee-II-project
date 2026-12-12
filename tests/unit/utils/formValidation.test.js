import {
  validateDemoCode,
  validateEmail,
  validateRequired,
  validateUpiId,
} from '../../../src/utils/formValidation'

describe('validateRequired', () => {
  test.each([
    ['   ', 'Name', 'Please enter Name.'],
  ])('validates %j as a required Name field', (value, label, expected) => {
    expect(validateRequired(value, label)).toBe(expected)
  })
})

describe('validateEmail', () => {
  test.each([
    ['person@example.com', ''],
    ['  person@example.com  ', ''],
    ['personexample.com', 'Please enter a valid email address.'],
    ['', 'Please enter your email address.'],
  ])('validates email input %j', (value, expected) => {
    expect(validateEmail(value)).toBe(expected)
  })
})

describe('validateUpiId', () => {
  test.each([
    ['demo@upi', ''],
    ['not a UPI ID', 'Enter a valid demo UPI ID, such as demo@upi.'],
  ])('validates UPI input %j', (value, expected) => {
    expect(validateUpiId(value)).toBe(expected)
  })

  test('reports an empty UPI ID as required', () => {
    expect(validateUpiId('  ')).toBe('Please enter your UPI ID.')
  })
})

describe('validateDemoCode', () => {
  test.each([
    ['VIBE-DEMO', ''],
    ['incorrect', 'Enter the demo approval code VIBE-DEMO.'],
    ['', 'Please enter the demo approval code.'],
  ])('validates demo code %j', (value, expected) => {
    expect(validateDemoCode(value)).toBe(expected)
  })
})
