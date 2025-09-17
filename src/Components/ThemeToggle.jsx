// src/components/ThemeToggle.jsx
import React, { Component } from 'react';

class ThemeToggle extends Component {
  state = {
    isDark: false,
  };

  toggleTheme = () => {
    this.setState(prevState => ({ isDark: !prevState.isDark }));
  };

  render() {
    const theme = this.state.isDark ? 'dark' : 'light';
    const containerStyle = {
      backgroundColor: this.state.isDark ? '#2c3e50' : '#ecf0f1',
      color: this.state.isDark ? '#ecf0f1' : '#2c3e50',
      padding: '30px',
      borderRadius: '10px',
      textAlign: 'center',
      margin: '10px',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
    };

    return (
      <div style={containerStyle}>
        <h3>Current Theme: {theme}</h3>
        <p>Toggle to switch between light and dark mode.</p>
        <button onClick={this.toggleTheme} style={styles.button}>
          Toggle Theme
        </button>
      </div>
    );
  }
}

const styles = {
  button: {
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '5px',
    cursor: 'pointer',
    marginTop: '15px',
  },
};

export default ThemeToggle;