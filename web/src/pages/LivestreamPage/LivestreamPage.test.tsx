import { render } from '@redwoodjs/testing/web'

import LivestreamPage from './LivestreamPage'

//   Improve this test with help from the Redwood Testing Doc:
//   https://redwoodjs.com/docs/testing#testing-pages-layouts

describe('LivestreamPage', () => {
  it('renders successfully', () => {
    expect(() => {
      render(<LivestreamPage />)
    }).not.toThrow()
  })
})
