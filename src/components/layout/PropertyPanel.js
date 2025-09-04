import React from 'react';
import styled from 'styled-components';
import { useBuilder } from '../../contexts/BuilderContext';

const PanelContainer = styled.div`
  grid-area: properties;
  background-color: #f5f5f5;
  border-left: 1px solid #ddd;
  padding: 20px;
  overflow-y: auto;
`;

const PanelTitle = styled.h3`
  font-size: 1rem;
  margin-bottom: 15px;
  color: #333;
`;

const NoSelection = styled.div`
  color: #777;
  font-style: italic;
  text-align: center;
  margin-top: 50px;
`;

const FormGroup = styled.div`
  margin-bottom: 15px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 5px;
  font-size: 0.9rem;
  color: #555;
`;

const Input = styled.input`
  width: 100%;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 0.9rem;
`;

const Button = styled.button`
  background-color: #e74c3c;
  color: white;
  border: none;
  padding: 8px 15px;
  border-radius: 4px;
  cursor: pointer;
  margin-top: 20px;
  width: 100%;
  
  &:hover {
    background-color: #c0392b;
  }
`;

const PropertyPanel = () => {
  const { selectedElement, updateElement, removeElement } = useBuilder();
  
  if (!selectedElement) {
    return (
      <PanelContainer>
        <PanelTitle>Properties</PanelTitle>
        <NoSelection>Select an element to edit its properties</NoSelection>
      </PanelContainer>
    );
  }
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    updateElement(selectedElement.id, { [name]: value });
  };
  
  const handleStyleChange = (e) => {
    const { name, value } = e.target;
    updateElement(selectedElement.id, { 
      style: { ...selectedElement.style, [name]: value } 
    });
  };
  
  const handleDelete = () => {
    removeElement(selectedElement.id);
  };
  
  // Render different property forms based on element type
  const renderProperties = () => {
    switch (selectedElement.type) {
      case 'text':
        return (
          <>
            <FormGroup>
              <Label>Text Content</Label>
              <Input 
                type="text" 
                name="content" 
                value={selectedElement.content || ''} 
                onChange={handleChange} 
              />
            </FormGroup>
            <FormGroup>
              <Label>Font Size (px)</Label>
              <Input 
                type="number" 
                name="fontSize" 
                value={selectedElement.style.fontSize || '16'} 
                onChange={handleStyleChange} 
              />
            </FormGroup>
            <FormGroup>
              <Label>Color</Label>
              <Input 
                type="color" 
                name="color" 
                value={selectedElement.style.color || '#000000'} 
                onChange={handleStyleChange} 
              />
            </FormGroup>
          </>
        );
        
      case 'button':
        return (
          <>
            <FormGroup>
              <Label>Button Text</Label>
              <Input 
                type="text" 
                name="content" 
                value={selectedElement.content || 'Button'} 
                onChange={handleChange} 
              />
            </FormGroup>
            <FormGroup>
              <Label>Background Color</Label>
              <Input 
                type="color" 
                name="backgroundColor" 
                value={selectedElement.style.backgroundColor || '#3498db'} 
                onChange={handleStyleChange} 
              />
            </FormGroup>
            <FormGroup>
              <Label>Text Color</Label>
              <Input 
                type="color" 
                name="color" 
                value={selectedElement.style.color || '#ffffff'} 
                onChange={handleStyleChange} 
              />
            </FormGroup>
          </>
        );
        
      case 'image':
        return (
          <>
            <FormGroup>
              <Label>Image URL</Label>
              <Input 
                type="text" 
                name="src" 
                value={selectedElement.src || 'https://via.placeholder.com/150'} 
                onChange={handleChange} 
              />
            </FormGroup>
            <FormGroup>
              <Label>Alt Text</Label>
              <Input 
                type="text" 
                name="alt" 
                value={selectedElement.alt || ''} 
                onChange={handleChange} 
              />
            </FormGroup>
          </>
        );
        
      default:
        return null;
    }
  };
  
  return (
    <PanelContainer>
      <PanelTitle>Properties: {selectedElement.type}</PanelTitle>
      
      <FormGroup>
        <Label>Position X (px)</Label>
        <Input 
          type="number" 
          name="x" 
          value={selectedElement.position.x} 
          onChange={(e) => {
            updateElement(selectedElement.id, { 
              position: { ...selectedElement.position, x: Number(e.target.value) } 
            });
          }} 
        />
      </FormGroup>
      
      <FormGroup>
        <Label>Position Y (px)</Label>
        <Input 
          type="number" 
          name="y" 
          value={selectedElement.position.y} 
          onChange={(e) => {
            updateElement(selectedElement.id, { 
              position: { ...selectedElement.position, y: Number(e.target.value) } 
            });
          }} 
        />
      </FormGroup>
      
      <FormGroup>
        <Label>Width (px)</Label>
        <Input 
          type="number" 
          name="width" 
          value={selectedElement.size.width} 
          onChange={(e) => {
            updateElement(selectedElement.id, { 
              size: { ...selectedElement.size, width: Number(e.target.value) } 
            });
          }} 
        />
      </FormGroup>
      
      <FormGroup>
        <Label>Height (px)</Label>
        <Input 
          type="number" 
          name="height" 
          value={selectedElement.size.height} 
          onChange={(e) => {
            updateElement(selectedElement.id, { 
              size: { ...selectedElement.size, height: Number(e.target.value) } 
            });
          }} 
        />
      </FormGroup>
      
      {renderProperties()}
      
      <Button onClick={handleDelete}>Delete Element</Button>
    </PanelContainer>
  );
};

export default PropertyPanel;