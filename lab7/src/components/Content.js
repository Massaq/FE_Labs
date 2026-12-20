import React, { Component } from "react";

// Компонент Content реалізовано у вигляді class
// Варіант 1: (1 mod 10) + 1 = 2-й елемент (getElementById) та 3-й елемент (querySelector)
class Content extends Component {
    constructor(props) {
        super(props);
        this.state = {
            secondClicks: 0,
            thirdClicks: 0
        };
        this.handleSecondClick = this.handleSecondClick.bind(this);
        this.handleThirdClick = this.handleThirdClick.bind(this);
    }

    handleSecondClick() {
        const nextCount = this.state.secondClicks + 1;
        this.setState({ secondClicks: nextCount });
        const el = document.getElementById("react-target-by-id");
        if (el) {
            if (nextCount % 2 === 1) {
                el.style.backgroundColor = "#018f8f";
                el.style.color = "#ffffff";
            } else {
                el.style.backgroundColor = "#f5f501";
                el.style.color = "#1a1a1a";
            }
        }
    }

    handleThirdClick() {
        const nextCount = this.state.thirdClicks + 1;
        this.setState({ thirdClicks: nextCount });
        const el = document.querySelector(".react-target-by-query");
        if (el) {
            if (nextCount % 2 === 1) {
                el.style.backgroundColor = "#f5f501";
                el.style.color = "#1a1a1a";
            } else {
                el.style.backgroundColor = "#018f8f";
                el.style.color = "#ffffff";
            }
        }
    }

    render() {
        return (
            <main>
                <p
                    id="react-target-by-id"
                    className="clickable"
                    onClick={this.handleSecondClick}
                >
                    Дата та місце народження: 8 квітня 2007 року, м. Охтирка.
                </p>

                <p
                    className="react-target-by-query clickable"
                    onClick={this.handleThirdClick}
                >
                    Освіта: загальноосвітня школа, м. Охтирка; НТУУ «КПІ ім. Ігоря Сікорського», ФІОТ, спеціальність 126 «Інформаційні системи та технології» (група ІА-42), м. Київ.
                </p>

                <p>Хобі:</p>
                <ul>
                    <li>Програмування та веброзробка</li>
                    <li>Велоспорт</li>
                    <li>Фотографія</li>
                    <li>Настільні ігри</li>
                </ul>

                <p>Улюблені фільми:</p>
                <ol>
                    <li>«Інтерстеллар» (Interstellar), 2014</li>
                    <li>«Початок» (Inception), 2010</li>
                    <li>«Матриця» (The Matrix), 1999</li>
                </ol>

                <p>
                    Львів — культурна столиця України, одне з наймальовничіших міст Європи з багатовіковою історією.
                    Історичний центр міста занесено до списку Світової спадщини ЮНЕСКО. Особливу атмосферу створюють
                    вузькі бруковані вулички, площа Ринок із міською Ратушею, затишні кав'ярні та унікальне поєднання
                    архітектурних стилів ренесансу, бароко й модерну.
                </p>
            </main>
        );
    }
}

export default Content;
