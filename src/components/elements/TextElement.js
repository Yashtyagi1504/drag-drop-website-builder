import React, { useRef } from 'react';
import styled from 'styled-components';
import { useBuilder } from '../../contexts/BuilderContext';

const Element = styled.div`
  position: absolute;
  left: ${props => props.position.x}px;
  top: ${props => props.position.y}px;
  width: ${props => props.size.width}px;
  min-height: ${props => props.size.height}px;
  cursor: move;
  user-select: none;
  border: ${props => props.isSelected ? '2px solid #3498db' : '2px solid transparent'};
  padding: 5px;
  box-sizing: border-box;
`;

const TextContent = styled.div`
  width: 100%;
  height: 100%;
  font-size: ${props => props.style.fontSize ? `${props.style.fontSize}px` : '16px'};
  color: ${props => props.style.color || '#000'};
  font-weight: ${props => props.style.fontWeight || 'normal'};
  text-align: ${props => props.style.textAlign || 'left'};
`;

const TextElement = ({ element }) => {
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
  
  return (
    <Element 
      ref={elementRef}
      position={element.position}
      size={element.size}
      isSelected={isSelected}
      onMouseDown={handleMouseDown}
    >
      <TextContent style={element.style}>
        {element.content}
      </TextContent>
    </Element>
  );
};

export default TextElement;