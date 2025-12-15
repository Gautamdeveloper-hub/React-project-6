import AddTodo from "./components/AddTodo";
import TodoTitle from "./components/todoTitle";
import TodoItems from "./components/todoItems";
const App = () => {
  const todoItems=[
{
  name:"Buy milk",
  dueDate:"03/02/2025"
},
{
  name:"Go to College",
  dueDate:"03/02/2025"
},
{
  name:"Go to school",
  dueDate:"03/02/2025"
}

  ]
  return (
    <center className="todo-container">
      <TodoTitle/>
      <AddTodo />

      <TodoItems todoItems={todoItems}/>
    
    </center>
  );
};

export default App;
