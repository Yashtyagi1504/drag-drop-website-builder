import React from 'react';
import styled from 'styled-components';
import { useBuilder } from '../../contexts/BuilderContext';

const HeaderContainer = styled.header`
  grid-area: header;
  background-color: #2c3e50;
  color: white;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
`;

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
`;

const Button = styled.button`
  background-color: ${props => props.primary ? '#3498db' : 'transparent'};
  color: white;
  border: ${props => props.primary ? 'none' : '1px solid white'};
  padding: 8px 15px;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    background-color: ${props => props.primary ? '#2980b9' : 'rgba(255, 255, 255, 0.1)'};
  }
`;

const Header = () => {
  const { saveLayout, loadLayout } = useBuilder();
  
  return (
    <HeaderContainer>
      <Logo>Website.co.in Builder</Logo>
      <ButtonGroup>
        <Button onClick={loadLayout}>Load</Button>
        <Button primary onClick={saveLayout}>Save</Button>
      </ButtonGroup>
    </HeaderContainer>
  );
};

export default Header;