import React, {useState, useEffect} from "react";

const initialTodos = [
  {id: 0, text: "Visit a friend", done: false},
  {id: 1, text: "Take a trip to Jigawa", done: true},
  {id: 2, text: "Run the code", done: true},
  {id: 3, text: "Go to the jym", done: false},
  {id: 4, text: "Study harder", done: true},
]

function App () {
  const [todos, setTodos] = useState(() => {
    const storedTodos = localStorage.getItem("todos");
    return storedTodos ? JSON.parse(storedTodos) : initialTodos;
  });
  const [inputText, setInputText] = useState("");
  const [filter, setFilter] = useState("all");
  // loading  from local storage
  // useEffect(() => {
  //   const storedTodos = localStorage.getItem("todos");
  //   if(storedTodos) {
  //     setTodos(JSON.parse(storedTodos));
  //   }
  // },[]);

  // saving to local storage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if(inputText.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: inputText,
      done: false,
    }

    setTodos([...todos, newTask]);
    setInputText("");
  }

    const handleDelete = (id) => {
      const newTodos = todos.filter(todo => todo.id !== id);
      setTodos(newTodos);
    }

    const handleToggleDone = (todoId) => {
      const updatedTodo = todos.map(todo => {
        if(todo.id === todoId) {
          return {...todo, done: !todo.done};
        }
        return todo;
      });
      setTodos(updatedTodo);
    }

    let filteredTodos = todos;
    if(filter === "active") {
      filteredTodos = todos.filter(todo => !todo.done);
    } else if(filter === "completed") {
      filteredTodos = todos.filter(todo => todo.done);
    }


    
  return(
    <>
    <div className="bg-gray-300  max-w-screen h-screen p-6 max-h-screen mx-auto">
      <div className="bg-gray-500 flex flex-col  items-center border rounded-lg shadow-xl p-4 w-full h-full px-8">
        <h1 className="text-4xl text-white  text-center font-bold m-2 ">My todo App</h1>
        <div className="flex gap-8">
          <button onClick={() => setFilter("all")} className={`bg-gray-700 shadow-xl transition-colors duration-200 text-white  rounded  hover:px-4 hover:bg-gray-900    px-2  ${filter === "all" ? "bg-blue-800 hover:bg-blue-900 animate-bounce"  : "bg-gray-700"}`}>All</button>
          <button onClick={() => setFilter("active")} className={`bg-gray-700 shadow-xl transition-colors duration-200 text-white  rounded  hover:px-4 hover:bg-gray-900   px-2 ${filter === "active" ? "bg-blue-800 hover:bg-blue-900 animate-bounce" : "bg-gray-700 "}`}>Active</button>
          <button onClick={() => setFilter("completed")} className={`bg-gray-700 shadow-xl transition-colors duration-200 text-white  rounded  hover:px-4 hover:bg-gray-900   px-2 ${filter === "completed" ? "bg-blue-800 hover:bg-blue-900 animate-bounce" : "bg-gray-700"}`} >Completed</button>
        </div>
        <ul className="m-2 bg-gray-600  rounded-xl shadow-xl w-full p-8" style={{overflow: "scroll"}}>
          {filteredTodos.map(todo => (
          
            <li key={todo.id} className="p-2 list-numeric">
              
              <input type="checkbox" checked={todo.done} onChange={() => handleToggleDone(todo.id)}  />
                {todo.text} {todo.done} 
              <button onClick={() => handleDelete(todo.id)} className="bg-gray-800 ml-8 transition-colors duration-200 shadow-xl   rounded  hover:px-4    px-2 text-white ">Delete</button>
              
              </li>
          ))}
          
        </ul>
        <form onSubmit={handleSubmit}>
          <input className="p-2 rounded-lg h-8 text-black border shadow-xl m-2" type="text" placeholder="Input task..." value={inputText} onChange={(e) => setInputText(e.target.value)} />
          <button className="bg-gray-800  border shadow-xl transition-colors duration-200 text-white  rounded  hover:px-4    px-2 animate-pulse">Add</button>
        </form>
      </div>
    </div>
    </>
  );
}

export default App;