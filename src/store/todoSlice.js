import {createSlice, current} from '@reduxjs/toolkit'

const todoSlice = createSlice({
    name: 'todos',
    initialState: {
        todos: [],
    },
    reducers: {
        //add task
        addTodo (state, action) {
            console.log(state);
            console.log(current(state));
            console.log(action);
            state.todos.push({
                id: new Date().toISOString(),
                text: action.payload.text,
                completed: false
            })
        },

        //delete task
        removeTodo (state, action) {
            state.todos = state.todos.filter(todo => todo.id !== action.payload.id)
        },

        //change state of the task
        toggleTodoComplete (state, action){
            const toggledTodo = state.todos.find(todo => todo.id === action.payload.id);
            toggledTodo.completed = !toggledTodo.completed;
        }
    }
})
export const {addTodo, removeTodo, toggleTodoComplete} = todoSlice.actions;
export default todoSlice.reducer;