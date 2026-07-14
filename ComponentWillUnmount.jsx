import React from "react";

class ComponentWillUnmount extends React.Component {
  componentDidMount() {
    this.timer = setInterval(() => {
      console.log("Running...");
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
    console.log("Timer Stopped");
  }

  render() {
    return <h2>Timer Component</h2>;
  }
}

export default ComponentWillUnmount;