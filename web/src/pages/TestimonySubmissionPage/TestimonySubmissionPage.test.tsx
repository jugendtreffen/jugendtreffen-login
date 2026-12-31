import { fireEvent, render, screen, waitFor } from '@redwoodjs/testing/web'

import TestimonySubmissionPage from './TestimonySubmissionPage'

const mockSubmitTestimony = jest.fn()
const mockUseMutation = jest.fn(() => [mockSubmitTestimony, { loading: false }])

jest.mock('@redwoodjs/web', () => ({
  ...jest.requireActual('@redwoodjs/web'),
  useMutation: () => mockUseMutation(),
}))

describe('TestimonySubmissionPage', () => {
  beforeEach(() => {
    mockSubmitTestimony.mockReset()
    mockUseMutation.mockReturnValue([mockSubmitTestimony, { loading: false }])
  })

  it('sends the report with optional contact fields and displays success', async () => {
    mockSubmitTestimony.mockResolvedValue({ data: { submitTestimony: true } })
    render(<TestimonySubmissionPage />)

    fireEvent.change(screen.getByLabelText(/Deine Erfahrung/), {
      target: { value: 'Ich habe eine schöne Erfahrung gemacht.' },
    })
    fireEvent.change(screen.getByLabelText(/^Name/), {
      target: { value: 'Alex' },
    })
    fireEvent.change(screen.getByLabelText(/^E-Mail/), {
      target: { value: 'alex@example.com' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Erfahrung senden' }))

    await waitFor(() =>
      expect(mockSubmitTestimony).toHaveBeenCalledWith({
        variables: {
          input: {
            message: 'Ich habe eine schöne Erfahrung gemacht.',
            name: 'Alex',
            email: 'alex@example.com',
            website: '',
          },
        },
      })
    )
    expect(await screen.findByText('Danke fürs Teilen!')).toBeInTheDocument()
  })

  it('shows an error when delivery fails', async () => {
    mockSubmitTestimony.mockRejectedValue(new Error('mail failed'))
    render(<TestimonySubmissionPage />)

    fireEvent.change(screen.getByLabelText(/Deine Erfahrung/), {
      target: { value: 'Ich habe eine schöne Erfahrung gemacht.' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Erfahrung senden' }))

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Bitte versuche es später erneut.'
    )
  })
})
