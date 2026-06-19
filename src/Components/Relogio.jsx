import React from 'react';

class Relogio extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hora: new Date()
    };
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState({
        hora: new Date()
      });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  render() {
    return (
      <div className="relogio">
        <h2>
          {this.state.hora.toLocaleTimeString()}
        </h2>
      </div>
    );
  }
}

export default Relogio;