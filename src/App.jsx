import { useState,useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [todo, setTodo] = useState("")
  const [Todos, setTodos] = useState([])
  const [showFinished, SetshowFinished] = useState(true)  
  useEffect(() => {
    let todoString = localStorage.getItem("Todos");
    if(todoString){
      let todos = JSON.parse(localStorage.getItem("Todos"));
      setTodos(todos);
    }
  }, [])
  useEffect(() => {
    localStorage.setItem("Todos",JSON.stringify(Todos))
  }, [Todos])
  const handleEdit = (e,id) => {
    let t = Todos.filter(item=>{ return item.id===id});
    console.log(t[0].todo);
    setTodo(t[0].todo);
    let newTodos = Todos.filter(item => {
      return item.id!==id;
    })
    setTodos(newTodos);
  }
  
  const handleDelete = (e, id) => {
    let newTodos = Todos.filter(item=>{
      return item.id!==id
    });
    setTodos(newTodos);
  }
  const handleAdd = () => {
    setTodos([...Todos, {id:uuidv4(), todo, isCompleted: false }])
    setTodo("")
    saveToLocalStorage()
  }
  const toggleFinished = (params) => {
    SetshowFinished(!showFinished);
  }
  const handleChange = (e) => {
    setTodo(e.target.value)
  }
  const handleCheckbox = e => {
    let id = e.target.name
    let index = Todos.findIndex(e =>{ return e.id === id;})
    let newTodos = [...Todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos);
    
  }
  return (
    <>
      <Navbar></Navbar>
      <div className="container mx-auto my-5 rounded-xl bg-violet-100 p-5 min-h-[80vh]">
        <h1 className='text-center text-xl font-bold'>DoIT - Manage Your Todos at one place</h1>
        <div className='addTodo flex flex-col gap-2'>
          
          <h2 className='text-lg font-bold'>Add a Todo</h2>
          <input onChange={handleChange} value={todo} type="text" className='w-full bg-white h-10 rounded-full p-2' />
          <button onClick={handleAdd} disabled={todo.length<3} className='bg-violet-800 hover:bg-violet-950 my-3 py-1 text-white rounded-md font-bold disabled:bg-violet-400'>Save</button>
        </div>
        <h2 className='text-lg font-bold'>Your Todos</h2>
        <input type="checkbox" onChange={toggleFinished} checked={showFinished} />  <span className='m-2 text-lg font-bold'>Show Finished</span>
        <div className="todos">
          {Todos.length === 0 && <div>No todos to display</div>}
          {Todos.map(item=>{
          return (showFinished|| !item.isCompleted) && <div key={item.id} className="todo flex w-1/2 my-3 justify-between">
            <div className='flex gap-4'>
          <input onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} name={item.id} id="" />
          <div className={item.isCompleted?"line-through":""}>{item.todo}</div>
            </div>
          <div className="buttons flex h-full">
            <button onClick={(e) =>handleEdit(e,item.id)} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-white rounded-md mx-2 font-bold'>Edit</button>
            <button onClick={(e) =>handleDelete(e,item.id)} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-white rounded-md mx-2 font-bold'>Delete</button>
          </div>
        </div>
        })}
</div>
      </div>
    </>
  )
}
export default App
