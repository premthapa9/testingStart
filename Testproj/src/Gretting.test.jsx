import { render, screen } from '@testing-library/react'
import Gretting from './Gretting'
import userEvent from '@testing-library/user-event'

describe('Gretting component', () => {
  test('renders the correct greeting message', () => {
    const {container, debug} = render(<Gretting name="Alice" />)
    const greetingElement = screen.getByText(/Hello, Alice/i)
    debug();
    console.log(container.innerHTML);
    expect(greetingElement).toBeInTheDocument()
  })
  test('renders the correct custom greeting message', () => {
    render(<Gretting name="Bob" greeting="Hi" />)
    const greetingElement = screen.getByText(/Hi, Bob/i)
    expect(greetingElement).toBeInTheDocument()
  })
  test('renders the welcome message', () => {
    render(<Gretting name="Charlie" />)

    const welcomeElement = screen.getByTestId('love')
    expect(screen.getByRole('heading')).toHaveTextContent(/Hello, Charlie/i);
    expect(welcomeElement).toBeInTheDocument()
  })
  test('matches snapshot', () => {
    const { container } = render(<Gretting name="Dave" />)
    
    expect(container).toMatchSnapshot()
  })
  test('handles missing name prop gracefully', () => {
    render(<Gretting />)    
    expect(screen.getByText(/Hello,/i)).toBeInTheDocument()
  })
  
  test('Button gets rendered', async() => {
    render(<Gretting name="Alice" />)
    const user = userEvent.setup();

    

    const inputbox = screen.getByRole('textbox');
    await user.type(inputbox, 'John');
    expect(inputbox).toHaveValue('John');

    await user.clear(inputbox);
    expect(inputbox).toHaveValue('');
  })
})