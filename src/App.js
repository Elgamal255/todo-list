// import logo from "./logo.svg";
import "./App.css";
import TodoList from "./Component/TodoList";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { TodosContext } from "./contexts/todosContext";
import { v4 as uuidv4 } from "uuid";
import { useState } from "react";
// import MySnackbar from "./Component/MySnackBar";
import { ToastProvider } from "./contexts/ToastContext";

const theme = createTheme({
  typography: {
    fontFamily: ["Alexandria"],
  },

  palette: {
    primary: {
      main: "#dd2c00",
    },
  },
});

const inTodos = [
  {
    id: uuidv4(),
    title: "iuguyyuggg",
    details: "lkukjbkuu",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "iuguyyuggg",
    details: "lkukjbkuu",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "iuguyyuggg",
    details: "lkukjbkuu",
    isCompleted: false,
  },
];

function App() {
  const [todos, setTodos] = useState(inTodos);

  return (
    <ThemeProvider theme={theme}>
      <ToastProvider>
        <div
          className="App"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "#191b1f",
            height: "100vh",
            direction: "rtl",
          }}
        >
          <TodosContext.Provider value={{ todos, setTodos }}>
            <TodoList />
          </TodosContext.Provider>
        </div>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
