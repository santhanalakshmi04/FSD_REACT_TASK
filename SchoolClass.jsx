import React from "react";

class SchoolClass extends React.Component {
    constructor() {
        super();
        this.state = {
            benches: 30
        };
    }

    render() {
        return (
            <>
                <h2>School Classroom</h2>
                <p>Available Benches: {this.state.benches}</p>
            </>
        );
    }
}

export default SchoolClass;