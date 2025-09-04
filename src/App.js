import React from 'react';
import styled from 'styled-components';
import { BuilderProvider } from './contexts/BuilderContext';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import Canvas from './components/layout/Canvas';
import PropertyPanel from './components/layout/PropertyPanel';

const AppContainer = styled.div`
  display: grid;
  grid-template-rows: 60px 1fr;
  grid-template-columns: 250px 1fr 300px;
  grid-template-areas:
    "header header header"
    "sidebar canvas properties";
  height: 100vh;
  width: 100vw;
  overflow: hidden;
`;

function App() {
  return (
    <BuilderProvider>
      <AppContainer>
        <Header />
        <Sidebar />
        <Canvas />
        <PropertyPanel />
      </AppContainer>
    </BuilderProvider>
  );
}

export default App;
