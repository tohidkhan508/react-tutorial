import React, { Component } from "react";

class UserGreeting extends Component {
  constructor(props) {
    super(props);

    this.state = {
      isLoggedIn: true,
    };
  }

  render() {
    // conditionally short circuit AND operator

    return this.state.isLoggedIn && <div>Welcome Tohid</div>;

    // Conditionally ternary operator

    // return this.state.isLoggedIn ? (
    //   <div>Welcome Tohid</div>
    // ) : (
    //   <div>Welcome Guest</div>
    // );

    // Conditionally element variable operator

    // let message
    // if (this.state.isLoggedIn) {
    //     message = <div>Welcome Tohid</div>
    // } else {
    //     message = <div>Welcome Guest</div>
    // }

    // return <div>{message}</div>

    // Conditionally if/else operator

    // if (this.state.isLoggedIn) {
    //   return <div>Welcome Tohid</div>;
    // } else {
    //   return <div>Welocme Guest</div>;
    // }

    // return (
    //   <div>
    //     <div>Welcome Tohid</div>
    //     <div>Welcome Guest</div>
    //   </div>
    // );
  }
}

export default UserGreeting;
