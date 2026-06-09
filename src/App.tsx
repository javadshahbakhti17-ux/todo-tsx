import { useState } from "react";
import image from "./images/black-wing-logo-design-sleek-white-background-symbolizing-freedom-speed-agility-stylized-wings-perfect-434277789.webp";


type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

export default function App() {
  const [text, setText] = useState<string>("");
  const [todos, setTodos] = useState<Todo[]>([]);
  const [checkedItems, setCheckedItems] = useState<number[]>([]);
  const [editId, setEditId] = useState< number | null >(null);
  const [editText, setEditText] = useState("");

  const checkboxes: number[] = [];
  for (let i = 1; i <= 16; i++) {
    checkboxes.push(i);
  }

  function handleAddTodo(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!text.trim()) return;

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: text,
        completed: false,
      },
    ]);

    setText("");
  }

  function deleteTodo(id: number) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  function toggleTodo(id: number) {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
            ...todo,
            completed: !todo.completed,
          }
          : todo,
      ),
    );
  }

  function startEdit(todo: Todo) {
    setEditId(todo.id);
    setEditText(todo.text);
  }

  function saveEdit(id: number) {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
            ...todo,
            text: editText,
          }
          : todo,
      ),
    );

    setEditId(null);
    setEditText("");
  }

  function clearCompleted() {
    setTodos([]);
  }

  function handleCheckboxChange(num: number, checked: boolean) {
    if (checked) {
      setCheckedItems([...checkedItems, num]);
    } else {
      setCheckedItems(checkedItems.filter((item) => item !== num));
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4">
      {/* HEADER */}
      <header className="flex justify-center items-center gap-8 py-6">
        <img
          src={image}
          alt="logo"
          className="w-32 h-32 mr-15 object-contain"
        />

        <p className="text-xl">My React Todo Project</p>
      </header>

      {/* MAIN SECTION */}
      <div
        className="
          flex
          flex-row
          gap-8
          mt-10
        "
      >
        {/* SIDEBAR */}
        <div className="lg:w-1/5">
          <ol type="1">
            {checkboxes.map((num , index) => (
              <li key={index} className="flex items-center gap-2 mt-3.5">
                <input
                  type="checkbox"
                  onChange={(e) => handleCheckboxChange(num, e.target.checked)}
                />

                <span>Item {num}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* CONTENT SIDEBAR */}
        <div className="lg:w-1/5">
          {checkedItems.map((item) => (
            <p key={item} className="my-2.5">
              {item}
            </p>
          ))}
        </div>

        {/* TODO APP */}
        <div className="flex-1">
          <h1 className="text-center text-2xl mb-8">todo app</h1>

          <main>
            <form
              onSubmit={handleAddTodo}
              className="
                flex
                justify-center
                items-center
                gap-3
              "
            >
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="please your text"
                className="
                  border
                  p-3
                  w-40
                  sm:w-56
                  md:w-72
                "
              />

              <button
                type="submit"
                className="
                  border
                  px-4
                  py-2
                "
              >
                add
              </button>
            </form>
          </main>

          {/* TODO LIST */}
          <ul className="mt-10 max-w-xl mx-auto">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className={`
                   flex
                   justify-between
                   items-center
                   border
                   p-4
                   mb-2
                   ${todo.completed ? "bg-green-500 text-white" : ""}  
                `}
              >
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                  />

                  {editId === todo.id ? (
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyDown={(e) => {
                        if(e.key === "Enter") {
                           saveEdit(todo.id);
                        }
                      }}
                      className="border px-2 py-1 text-black"
                    />
                  ) : (
                    <span>{todo.text}</span>
                  )}
                </label>

                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="
                     border
                     px-2
                     py-1
                   "
                >
                  delete
                </button>
                {editId === todo.id ? (
                  <button
                    onClick={() => saveEdit(todo.id)}
                    className="
                    border
                    px-2
                    py-1
                  "             
                  >
                    save
                  </button>
                ) : (
                  <button
                    onClick={() => startEdit(todo)}
                    className="
                    border
                    px-2
                    py-1
                  "
                  >
                    edit
                  </button>
                )}
              </li>
            ))}
          </ul>

          {/* TODO FOOTER */}
          <footer
            className="
              flex
              justify-around
              items-center
              gap-4
              mt-10
            "
          >
            <p>
              item number : <span>{todos.length}</span>
            </p>

            <button
              onClick={clearCompleted}
              className="
                border
                px-4
                py-2
              "
            >
              clear completed
            </button>
          </footer>
        </div>
      </div>

      <hr className="my-12" />

      {/* FOOTER */}
      <footer
        className="
          flex
          flex-col
          md:flex-row
          justify-around
          items-center
          gap-4
          mb-8
        "
      >
        <i>Lorem ipsum dolor sit amet.</i>

        <p>javad shahbakhti</p>

        <i>&copy; all rights reserved</i>
      </footer>
    </div>
  );
}
