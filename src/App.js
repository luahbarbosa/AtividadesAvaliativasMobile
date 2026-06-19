import React from 'react';
import Cabecalho from '../src/Components/Cabecalho.jsx';
import PacienteForm from '../src/Components/PacienteForm.jsx';
import Relogio from '../src/Components/Relogio.jsx';
import './App.css';

class App extends React.Component {
  render() {
    return (
      <div className="container">
        <Cabecalho nome="Clínica Saúde+" />

        <Relogio />

        <PacienteForm />
      </div>
    );
  }
}

export default App;