import React from "react";
import { BrowserRouter, Route, Routes } from "react-router"
import Home from "./Pages/Home/index.jsx"
import Login from "./Pages/Login/index.jsx"
import { Provider } from "react-redux"
import store from "./Store/index.js"

function App() {
  return <Provider store={store}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<div>Blank Page</div>}></Route>
        <Route path="/home" index element={<Home />}></Route>
        <Route path="/login" index element={<Login />}></Route>
      </Routes>
    </BrowserRouter>
  </Provider>
}

export default App;
