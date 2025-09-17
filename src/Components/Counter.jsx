 
import React, { Component } from 'react';

class Counter extends Component {
  state = {
    count: 0,
  };

  increment = () => {
    this.setState(prevState => ({ count: prevState.count + 1 }));
  };

  // decrement = () => {
  //   this.setState(prevState => ({ count: prevState.count - 1 }));
  // };

  reset = () => {
    this.setState({ count: 0 });
  };

  render() {
    return (
      <div style={styles.card}>
        <h3>Counter: {this.state.count}</h3>
        <div style={styles.buttonGroup}>
          {/* <button onClick={this.decrement} style={styles.button}>-</button> */}
          <button onClick={this.reset} style={styles.secondaryButton}>Reset</button>
          <button onClick={this.increment} style={styles.button}>+</button>
        </div>
      </div>
    );
  }
}

const styles = {
  card: {
    backgroundColor: '#e8f5e81f',
    padding: '20px',
    borderRadius: '10px',
    textAlign: 'center',
    margin: '10px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  },
  buttonGroup: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    marginTop: '15px',
  },
  button: {
    backgroundColor: '#27ae60',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  secondaryButton: {
    backgroundColor: '#e67e22',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '5px',
    cursor: 'pointer',
  },
};

export default Counter;