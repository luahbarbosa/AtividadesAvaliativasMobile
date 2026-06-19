import React from 'react';

class Cabecalho extends React.Component {
  render() {
    return (
      <header>
        <h1>{this.props.nome}</h1>
      </header>
    );
  }
}

export default Cabecalho;