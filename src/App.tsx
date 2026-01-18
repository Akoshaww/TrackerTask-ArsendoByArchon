import { useState, type ChangeEvent, useEffect } from 'react'
import './App.css'
import { Header } from './components/Header';
import EnterTask from './components/EnterTask';
import { Button } from './components/ui/button';



export type Priority = "easy" | "medium" | "focus mode"

type Themes = "light" | "dark";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
  priority: Priority;
}

const App: React.FC = () => {


  const [todo, setTodo] = useState<Todo[]>(() => {
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todo))
  }, [todo])


  const filters = ["all", "easy", "medium", "focus mode"] as const
  const [inputValue, setInputValue] = useState<string>('');
  const [filter, setFilter] = useState<Priority | "all">("all")
  const [priority, setPriority] = useState<Priority>("easy")
  function addTodo() {
    if (inputValue.trim() !== "")
      setTodo([...todo, { id: Date.now(), completed: false, text: inputValue, priority }])

    setInputValue("")
  }

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  function deleteTodo(id: number) {
    return () => setTodo(todo.filter(todo => todo.id !== id))
  }

  function toggleCompleteTodo(id: number) {
    setTodo(todo.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const filterTodo = todo.filter(t => filter === "all" ? true : t.priority === filter)

  //переключаем тему
  const [theme, setTheme] = useState<Themes>(
    (localStorage.getItem('theme') as Themes) || 'light'
  );

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // function focusMode(){
  //   if (filter === "focus mode") {
  //    setFilter("all");
  //   } else {
  //     setFilter("focus mode");
  // }
  // }

  return (
    <main className="min-h-screen flex flex-col items-center py-6 overflow-x-hidden">

      <Header theme={theme} toggleTheme={toggleTheme} />

      <div className="w-full flex flex-col items-center gap-2">
        <EnterTask
          handleInputChange={handleInputChange}
          inputValue={inputValue}
          priority={priority}
          setPriority={setPriority}
          addTodo={addTodo}
        />
        <div className="w-full flex justify-center">
          <div className="relative w-full max-w-xl">
            <div className="flex justify-between border-b border-white/10">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  data-active={filter === f}
                  className={`
            relative flex-1 pb-3 text-sm font-semibold uppercase
            text-center transition-colors
            ${filter === f
                      ? "bg-linear-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent"
                      : "text-gray-700 hover:text-gray-700"
                    }
            after:absolute after:left-1/2 after:-bottom-px
            after:h-0.5 after:w-10
            after:-translate-x-1/2
            after:bg-linear-to-r after:from-blue-500 after:to-blue-700
            after:scale-x-0 after:transition-transform after:duration-300
            data-[active=true]:after:scale-x-100
          `}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        <ul className="w-full max-w-xl flex flex-col gap-3 mt-6">
          {filterTodo.map(t => (
            <li
              key={t.id}
              className="
    flex items-center justify-between
    px-4 py-3
    rounded-xl
    bg-white/5
    border border-white/10
    transition
  "
            >
              <div className='mr-auto flex gap-4 w-60 wrap-break-word'>
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => toggleCompleteTodo(t.id)}
                className="accent-blue-500"
              />

              <span onClick={() => toggleCompleteTodo(t.id)}
                className={`flex-1 wrap-break-word text-[20px]  ${t.completed ? "line-through text-gray-700" : "text-blue-600 font-bold font-sans"}`}
              >
                {t.text}
              </span>
              </div>
              

              <div className="flex flex-nowrap gap-3 ml-auto shrink-0 ">
                <span className="text-xs text-blue-400">{t.priority}</span>
                <Button variant="glass" onClick={ deleteTodo(t.id)}>
                  Delete
                </Button>
              </div>
            </li>

          ))}
        </ul>

      </div>
    </main>

  )
}

export default App
