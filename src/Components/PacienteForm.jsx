import React from 'react';

class PacienteForm extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      nome: '',
      idade: '',
      cidade: '',
      sexo: '',
      atendimento: ''
    };
  }

  handleChange = (event) => {
    const { name, value } = event.target;

    this.setState({
      [name]: value
    });
  };

  handleSubmit = (event) => {
    event.preventDefault();

    alert(
      `Paciente: ${this.state.nome}
Idade: ${this.state.idade} anos
Cidade: ${this.state.cidade}
Sexo: ${this.state.sexo}
Tipo de atendimento: ${this.state.atendimento}`
    );
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>

        <label>Nome do paciente:</label>
        <input
          type="text"
          name="nome"
          value={this.state.nome}
          onChange={this.handleChange}
          required
        />

        <label>Idade:</label>
        <input
          type="number"
          name="idade"
          value={this.state.idade}
          onChange={this.handleChange}
          required
        />

        <label>Cidade:</label>
        <input
          type="text"
          name="cidade"
          value={this.state.cidade}
          onChange={this.handleChange}
          required
        />

        <label>Sexo:</label>
        <select
          name="sexo"
          value={this.state.sexo}
          onChange={this.handleChange}
          required
        >
          <option value="">Selecione</option>
          <option value="Masculino">Masculino</option>
          <option value="Feminino">Feminino</option>
          <option value="Outro">Outro</option>
        </select>

        <label>Tipo de atendimento:</label>
        <select
          name="atendimento"
          value={this.state.atendimento}
          onChange={this.handleChange}
          required
        >
          <option value="">Selecione</option>
          <option value="Consulta">Consulta</option>
          <option value="Exame">Exame</option>
          <option value="Retorno">Retorno</option>
          <option value="Emergência">Emergência</option>
        </select>

        <button type="submit">
          Cadastrar
        </button>

      </form>
    );
  }
}

export default PacienteForm;