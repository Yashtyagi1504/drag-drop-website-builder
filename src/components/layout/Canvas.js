import React, { useRef } from 'react';
import styled from 'styled-components';
import { useBuilder } from '../../contexts/BuilderContext';
import TextElement from '../elements/TextElement';
import ImageElement from '../elements/ImageElement';
import ButtonElement from '../elements/ButtonElement';

const CanvasContainer = styled.div`
  grid-area: canvas;
  background-color: #e9ecef;
  overflow: auto;
  padding: 20px;
  display: flex;
  justify-content: center;
`;

const CanvasArea = styled.div`
  width: 1200px;
  height: 1500px;
  background-color: white;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  position: relative;
`;

const Canvas = () => {
  const { elements, addElement, updateElementPosition, selectElement } = useBuilder();
  const canvasRef = useRef(null);
  
  const handleDragOver = (e) => {
    e.preventDefault();
  };
  
  const handleDrop = (e) => {
    e.preventDefault();
    const elementType = e.dataTransfer.getData('elementType');
    
    if (elementType) {
      const canvasRect = canvasRef.current.getBoundingClientRect();
      const x = e.clientX - canvasRect.left;
      const y = e.clientY - canvasRect.top;
      
      const id = addElement(elementType, { position: { x, y } });
      selectElement(id);
    }
  };
  
  const renderElement = (element) => {
    switch (element.type) {
      case 'text':
        return <TextElement key={element.id} element={element} />;
      case 'image':
        return <ImageElement key={element.id} element={element} />;
      case 'button':
        return <ButtonElement key={element.id} element={element} />;
      default:
        return null;
    }
  };
  
  return (
    <CanvasContainer>
      <CanvasArea 
        ref={canvasRef}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        {elements.map(renderElement)}
      </CanvasArea>
    </CanvasContainer>
  );
};

export default Canvas;