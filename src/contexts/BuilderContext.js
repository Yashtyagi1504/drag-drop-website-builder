import React, { createContext, useState, useContext } from 'react';
import { v4 as uuidv4 } from 'uuid';

const BuilderContext = createContext();

export const useBuilder = () => useContext(BuilderContext);

export const BuilderProvider = ({ children }) => {
  // State for elements on the canvas
  const [elements, setElements] = useState([]);
  
  // State for the currently selected element
  const [selectedElement, setSelectedElement] = useState(null);
  
  // Add a new element to the canvas
  const addElement = (type, defaultProps) => {
    const newElement = {
      id: uuidv4(),
      type,
      position: { x: 20, y: 20 },
      size: { width: 200, height: type === 'text' ? 50 : 100 },
      content: type === 'text' ? 'New Text' : '',
      style: {},
      ...defaultProps
    };
    
    setElements([...elements, newElement]);
    return newElement.id;
  };
  
  // Update an element's properties
  const updateElement = (id, updates) => {
    setElements(elements.map(el => 
      el.id === id ? { ...el, ...updates } : el
    ));
  };
  
  // Remove an element from the canvas
  const removeElement = (id) => {
    setElements(elements.filter(el => el.id !== id));
    if (selectedElement?.id === id) {
      setSelectedElement(null);
    }
  };
  
  // Update element position
  const updateElementPosition = (id, x, y) => {
    updateElement(id, { position: { x, y } });
  };
  
  // Select an element for editing
  const selectElement = (id) => {
    const element = elements.find(el => el.id === id);
    setSelectedElement(element);
  };
  
  // Save the current layout
  const saveLayout = () => {
    localStorage.setItem('website-builder-layout', JSON.stringify(elements));
    alert('Layout saved successfully!');
  };
  
  // Load a saved layout
  const loadLayout = () => {
    const savedLayout = localStorage.getItem('website-builder-layout');
    if (savedLayout) {
      setElements(JSON.parse(savedLayout));
      return true;
    }
    return false;
  };
  
  return (
    <BuilderContext.Provider value={{
      elements,
      selectedElement,
      addElement,
      updateElement,
      removeElement,
      updateElementPosition,
      selectElement,
      saveLayout,
      loadLayout
    }}>
      {children}
    </BuilderContext.Provider>
  );
};