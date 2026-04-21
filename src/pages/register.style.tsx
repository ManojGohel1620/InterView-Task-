import styled from 'styled-components';

export const Container = styled.div`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #43e97b, #38f9d7);
`;

export const Card = styled.div`
  background: #fff;
  padding: 2.5rem;
  border-radius: 16px;
  width: 360px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
`;

export const Title = styled.h2`
  text-align: center;
  margin-bottom: 5px;
`;

export const Subtitle = styled.p`
  text-align: center;
  color: #777;
  margin-bottom: 20px;
  font-size: 14px;
`;

export const InputGroup = styled.div`
  margin-bottom: 15px;
  position: relative;
`;

export const Input = styled.input`
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ddd;
  outline: none;

  &:focus {
    border-color: #43e97b;
    box-shadow: 0 0 5px rgba(67,233,123,0.5);
  }
`;

export const Toggle = styled.span`
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
`;

export const Button = styled.button`
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: none;
  background: #43e97b;
  color: white;
  font-weight: bold;
  cursor: pointer;

  &:hover {
    background: #2fd36b;
  }

  &:disabled {
    background: #aaa;
  }
`;

export const Error = styled.p`
  color: red;
  margin-top: 10px;
  text-align: center;
`;

export const LoginLink = styled.span`
  display: block;
  margin-top: 15px;
  text-align: center;
  color: #43e97b;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;