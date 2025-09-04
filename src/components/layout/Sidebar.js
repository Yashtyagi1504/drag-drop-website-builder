import React from 'react';
import styled from 'styled-components';
import { useBuilder } from '../../contexts/BuilderContext';

const SidebarContainer = styled.div`
  grid-area: sidebar;
  background-color: #f5f5f5;
  border-right: 1px solid #ddd;
  padding: 20px;
  overflow-y: auto;
`;

const SectionTitle = styled.h3`
  font-size: 1rem;
  margin-bottom: 15px;
  color: #333;
`;

const ElementList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 20px;
`;

const ElementButton = styled.div`
  background-color: white;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 10px;
  cursor: grab;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 10px;
  
  &:hover {
    border-color: #3498db;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  }
`;

const ElementIcon = styled.div`
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #555;
`;

const Sidebar = () => {
  const { addElement } = useBuilder();
  
  const handleDragStart = (e, type) => {
    e.dataTransfer.setData('elementType', type);
  };
  
  return (
    <SidebarContainer>
      <SectionTitle>Elements</SectionTitle>
      <ElementList>
        <ElementButton 
          draggable 
          onDragStart={(e) => handleDragStart(e, 'text')}
        >
          <ElementIcon>T</ElementIcon>
          Text
        </ElementButton>
        
        <ElementButton 
          draggable 
          onDragStart={(e) => handleDragStart(e, 'image')}
        >
          <ElementIcon>🖼️</ElementIcon>
          Image
        </ElementButton>
        
        <ElementButton 
          draggable 
          onDragStart={(e) => handleDragStart(e, 'button')}
        >
          <ElementIcon>🔘</ElementIcon>
          Button
        </ElementButton>
      </ElementList>
      
      <SectionTitle>Templates</SectionTitle>
      <ElementList>
        <ElementButton>
          <ElementIcon>📄</ElementIcon>
          Basic Page
        </ElementButton>
        <ElementButton>
          <ElementIcon>🏪</ElementIcon>
          Store
        </ElementButton>
        <ElementButton>
          <ElementIcon>📰</ElementIcon>
          Blog
        </ElementButton>
      </ElementList>
    </SidebarContainer>
  );
};

export default Sidebar;