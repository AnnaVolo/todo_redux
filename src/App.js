import './App.css';
import {useState} from 'react';

import {useDispatch} from 'react-redux';
import {addTodo} from './store/todoSlice';

import InputField from "./Components/InputField";
import TodoList from "./Components/TodoList";

function App() {
   // const [todos, setTodos] = useState([]);
    const [text, setText] = useState('');
    const dispatch = useDispatch();

    const addTask = () => {
        dispatch(addTodo({text: text}));
        setText('');
    }


  return (
    <div className="App">
       <InputField text={text} handleInput={setText} handleSubmit={addTask} />
        <TodoList />
    </div>
  );
}

export default App;
