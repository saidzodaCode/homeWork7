import React from "react";
import Header from "./components/Header/Header.jsx";
import TodoList from "./components/TodoList/TodoList.jsx";
import Logics from "./components/Logics/Logics.jsx";
import Footer from "./components/Footer/Footer.jsx";
import Footers from "./components/Footers/Footers.jsx";

export default function App() {
    return (
        <>
        <Header/>
        <TodoList />
        <Logics/>
        <Footer/>
        <Footers/>
        </>
    );
}