import React, { Component } from "react";
import PropTypes from "prop-types";

class WelcomeCard extends Component {
  static propTypes = {
    name: PropTypes.string.isRequired,
  };

  static defaultProps = {
    name: "Anonymous",
  };

  constructor(props) {
    super(props);
    this.state = {
      likes: 0,
    };
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.likes !== this.state.likes) {
      console.log(`🎉 Likes updated! New count: ${this.state.likes}`);
    }
  }

  handleLike = () => {
    this.setState((prevState) => ({
      likes: prevState.likes + 1,
    }));
  };

  handleReset = () => {
    this.setState({ likes: 0 });
  };

  render() {
    return (
      <div style={styles.card}>
        <h2 style={styles.heading}>Hello, {this.props.name}! 👋</h2>

        <p style={styles.text}>
          You have liked this {this.state.likes} time(s).
        </p>

        {this.state.likes > 0 && (
          <p style={{ color: "#27ae60", fontWeight: "bold", margin: "10px 0" }}>
            Thank you for liking! 🙏
          </p>
        )}

        <div style={{ marginTop: "15px" }}>
          <button onClick={this.handleLike} style={styles.button}>
            Like ❤️
          </button>
          <button
            onClick={this.handleReset}
            style={{
              ...styles.button,
              backgroundColor: "#e74c3c",
              marginLeft: "10px",
            }}
          >
            Reset 🔄
          </button>
        </div>
      </div>
    );
  }
}

const styles = {
  card: {
    backgroundColor: "lavender",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
    maxWidth: "400px",
    margin: "20px auto",
  },
  heading: {
    color: "#2c3e50",
    marginBottom: "15px",
  },
  text: {
    fontSize: "1.1rem",
    color: "#34495e",
    marginBottom: "20px",
  },
  button: {
    backgroundColor: "#3498db",
    color: "white",
    border: "none",
    padding: "10px 20px",
    fontSize: "1rem",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
};

export default WelcomeCard;
