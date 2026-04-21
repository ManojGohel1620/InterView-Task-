import React, { useState, ChangeEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks';
import { registerUser } from '../features/auth/authSlice';

import {
  Container,
  Card,
  Title,
  Subtitle,
  InputGroup,
  Input,
  Toggle,
  Button,
  Error,
  LoginLink
} from './register.style';

const Register: React.FC = () => {
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector(state => state.auth);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await dispatch(registerUser({ username, password }));
    if (registerUser.fulfilled.match(res)) {
      navigate('/login');
    }
  };

  return (
    <Container>
      <Card>
        <Title>Create Account 🚀</Title>
        <Subtitle>Register to get started</Subtitle>

        <form onSubmit={handleSubmit}>
          <InputGroup>
            <Input
              placeholder="Username"
              value={username}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setUsername(e.target.value)
              }
              required
            />
          </InputGroup>

          <InputGroup>
            <Input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setPassword(e.target.value)
              }
              required
            />
            <Toggle onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? '🙈' : '👁'}
            </Toggle>
          </InputGroup>

          <Button type="submit" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </Button>
        </form>

        {error && <Error>{error}</Error>}

        <LoginLink onClick={() => navigate('/login')}>
          Already have an account? Login
        </LoginLink>
      </Card>
    </Container>
  );
};

export default Register;