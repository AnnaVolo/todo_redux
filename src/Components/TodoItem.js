import React from 'react';
import {useDispatch} from 'react-redux';
import {removeTodo} from "../store/todoSlice";
import {toggleTodoComplete} from "../store/todoSlice";


const TodoItem = ({todo}) => {
    const dispatch = useDispatch();
    const removeTask = () => dispatch(removeTodo({id: todo.id}));
    const toggleTaskState = () => dispatch(toggleTodoComplete({id: todo.id}))
    return (
        <li key={todo.id}>
            <input type="checkbox"
                   checked={todo.completed}
                   onChange={toggleTaskState}
            />
            <span>{todo.text}</span>
            <span
                className="delete"
                onClick={removeTask}
            >&times;</span>
        </li>
    );
};

export default TodoItem;