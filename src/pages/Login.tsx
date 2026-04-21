import React, { useState, ChangeEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks';
import { loginUser } from '../features/auth/authSlice';

import {
  Container,
  Card,
  Title,
  Subtitle,
  InputGroup,
  Input,
  Toggle,
  Row,
  Button,
  Error,
  Forgot
} from './login.style';

const Login: React.FC = () => {
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector(state => state.auth);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Remember me logic
    if (remember) {
      localStorage.setItem('username', username);
    } else {
      localStorage.removeItem('username');
    }

    const res = await dispatch(loginUser({ username, password }));
    if (loginUser.fulfilled.match(res)) {
      navigate('/products');
    }
  };

  return (
    <Container>
      <Card>
        <Title>Welcome Back 👋</Title>
        <Subtitle>Login to your account</Subtitle>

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

          <Row>
            <label>
              <input
                type="checkbox"
                checked={remember}
                onChange={() => setRemember(!remember)}
              />{' '}
              Remember me
            </label>

            <Forgot onClick={() => alert('Forgot Password Clicked')}>
              Forgot?
            </Forgot>
          </Row>

          <Button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </Button>
        </form>

        {error && <Error>{error}</Error>}
      </Card>
    </Container>
  );
};

export default Login;