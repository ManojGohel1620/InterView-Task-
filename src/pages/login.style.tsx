import styled from 'styled-components';

export const Container = styled.div`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #4facfe, #00f2fe);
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
    border-color: #4facfe;
    box-shadow: 0 0 5px rgba(79,172,254,0.5);
  }
`;

export const Toggle = styled.span`
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
`;

export const Row = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  font-size: 14px;
`;

export const Button = styled.button`
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  border: none;
  background: #4facfe;
  color: white;
  font-weight: bold;
  cursor: pointer;

  &:hover {
    background: #3a8dde;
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

export const Forgot = styled.span`
  color: #4facfe;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;