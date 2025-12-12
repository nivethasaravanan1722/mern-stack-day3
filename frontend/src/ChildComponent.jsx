import React from "react";

const ChildComponent = (props) => {
    return (
        <div>
            <h1>this is child component</h1>
            <h3>Parent data : {props.data.username}</h3>
            <h3>email : {props.email}</h3>
            <h3>skills : {props.skills}</h3>
            
        </div>
    );
}
export default ChildComponent;
