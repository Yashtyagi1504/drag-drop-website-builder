import React, { useRef } from 'react';
import styled from 'styled-components';
import { useBuilder } from '../../contexts/BuilderContext';

const Element = styled.div`
  position: absolute;
  left: ${props => props.position.x}px;
  top: ${props => props.position.y}px;
  width: ${props => props.size.width}px;
  height: ${props => props.size.height}px;
  cursor: move;
  user-select: none;
  border: ${props => props.isSelected ? '2px solid #3498db' : '2px solid transparent'};
  box-sizing: border-box;
`;

const StyledButton = styled.button`
  width: 100%;
  height: 100%;
  background-color: ${props => props.style.backgroundColor || '#3498db'};
  color: ${props => props.style.color || '#ffffff'};
  border: ${props => props.style.border || 'none'};
  border-radius: ${props => props.style.borderRadius || '4px'};
  font-size: ${props => props.style.fontSize ? `${props.style.fontSize}px` : '16px'};
  cursor: pointer;
  
  &:hover {
    opacity: 0.9;
  }
`;

const ButtonElement = ({ element }) => {
  const { selectElement, selectedElement, updateElementPosition } = useBuilder();
  const elementRef = useRef(null);
  const isSelected = selectedElement?.id === element.id;
  
  const handleMouseDown = (e) => {
    e.stopPropagation();
    selectElement(element.id);
    
    const startX = e.clientX;
    const startY = e.clientY;
    const startLeft = element.position.x;
    const startTop = element.position.y;
    
    const handleMouseMove = (moveEvent) => {
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;
      updateElementPosition(element.id, startLeft + dx, startTop + dy);
    };
    
    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
    
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };
  
  const handleButtonClick = (e) => {
    // Prevent triggering the button's click action when in builder mode
    e.preventDefault();
  };
  
  return (
    <Element 
      ref={elementRef}
      position={element.position}
      size={element.size}
      isSelected={isSelected}
      onMouseDown={handleMouseDown}
    >
      <StyledButton 
        style={element.style} 
        onClick={handleButtonClick}
      >
        {element.content || 'Button'}
      </StyledButton>
    </Element>
  );
};

export default ButtonElement;