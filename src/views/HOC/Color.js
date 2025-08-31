import React from 'react';

// This function generates a random color code
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// Define the HOC. It takes a component (WrappedComponent) as an argument.
const Color = (WrappedComponent) => {
    // This is the new component that will be returned.
    return (props) => {
        return (
            <div style={{ color: getRandomColor() }}>
                {/* Render the original component and pass down all its props */}
                <WrappedComponent {...props} />
            </div>
        );
    };
};

export default Color;