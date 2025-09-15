import React from 'react';

const InputField = ({text, handleInput, handleSubmit}) => {
    return (
        <div>
            <label>
                <input type="text" value={text} onChange={(e) => handleInput(e.target.value)} />
                <button onClick={handleSubmit}>Add todo item</button>
            </label>
        </div>
    );
};

export default InputField;