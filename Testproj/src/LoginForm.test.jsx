import { render, screen } from '@testing-library/react';
import UserEvent from '@testing-library/user-event';



import LoginForm from './LoginForm';

describe('LoginForm component', () => {
    it('renders the login form', () => {
        render(<LoginForm onSubmit={() => {}} loading={false}  />);
        expect(screen.getByLabelText('email')).toBeInTheDocument();
    });
});