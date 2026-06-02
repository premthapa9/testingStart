import { render, screen } from '@testing-library/react';
import { ProfileCard } from './components/ProfileCard.jsx';

describe('Lesson 1.1: ProfileCard', () => {
  it('renders the developer name and title properly', () => {
    render(<ProfileCard />);
    
    // Check if the heading text is visible in our headless browser
    const heading = screen.getByRole('heading', { name: /jane doe/i });
    expect(heading).toBeInTheDocument();
    
    // Check if the subtitle text is present
    const paragraph = screen.getByText('Senior Frontend Engineer');
    expect(paragraph).toBeInTheDocument();
  });
});