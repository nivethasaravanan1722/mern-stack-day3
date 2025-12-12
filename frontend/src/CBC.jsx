import React, { Component } from "react";

class CBC extends Component {
  constructor() {
    super();
    this.state = {
      name: "jeevu",
      age: 21,
      updatedname: "",
      updatedpassword: ""
    };
    this.handle = () => {
      this.setState({
        name: this.state.updatedname,
        password: this.state.updatedpassword
      });
    };
  }

  render() {
    return (
      <div className="class-based">
        <h1
          style={{
            textAlign: "center",
            color: "blue"
          }}
        >
          States in CBC
        </h1>
        <h2>Name : {this.state.name}</h2>
        <h2>{this.state.age}</h2>
        <div className="row mx-5 my-3">
          <div className="col">
            <strong>NAME :</strong>
          </div>
          <div className="col">
            <input
              type="text"
              className="form-control"
              placeholder="Enter your name"
              onChange={(e) =>
                this.setState({ updatedname: e.target.value })
              }
            />
          </div>
          <div className="col">
            <strong>PASSWORD :</strong>
          </div>
          <div className="col">
            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              onChange={(e) =>
                this.setState({ updatedpassword: e.target.value })
              }
            />
          </div>
          <div className="row">
            <div className="btn btn-primary" onClick={this.handle}>
              <strong>Click here to submit</strong>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default CBC;
