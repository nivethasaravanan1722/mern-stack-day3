import React from "react";
import ChildComponent from "./ChildComponent.jsx";

const ParentComponent = () => {
    return (
        <div>
            <ChildComponent email = {"jeevs@gmail.com"} skills = {["c"  ,"python","java"]} data = {{username:"Ravi" , age: 12 }}/>
            <div>
                <h1>This is Parent</h1>
            </div>
        </div>
    );

}
export default ParentComponent;