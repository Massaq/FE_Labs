import React from "react";
import Header from "./components/Header";
import Content from "./components/Content";
import Image from "./components/Image";
import GoodsGallery from "./components/GoodsGallery";

function App() {
    return (
        <div className="app-container">
            <section className="task-block">
                <h1>Завдання 1. Компоненти Header, Content (class), Image</h1>
                <Header />
                <Content />
                <Image />
            </section>

            <hr className="divider" />

            <GoodsGallery />
        </div>
    );
}

export default App;
