import React from "react";
import city1 from "./assets/mikolayiv1.jpg";
import city2 from "./assets/mikolayiv2.jpg";

/*  Город Николаев */
function CityInfo() {
  return (
    <div className="card">
      <h1>Николаев (Николаев)</h1>
      <p><strong>Год основания:</strong> 1789</p>

      <h3>Достопримечательности</h3>
      <div className="images">
        <img src={city1} alt="Николаев достопримечательность 1" />
        <img src={city2} alt="Николаев достопримечательность 2" />
      </div>
    </div>
  );
}

/*Любимая книга */
function FavoriteBook() {
  return (
    <div className="card">
      <h2>Любимая книга</h2>
      <p><strong>Название:</strong> Цветы для Элджернона</p>
      <p><strong>Автор:</strong> Дэниел Киз</p>
      <p><strong>Жанр:</strong> Научная фантастика, драма</p>
      <p><strong>Количество страниц:</strong> 320</p>

      <h4>Рецензии:</h4>
      <ul>
        <li>Трогательная и эмоциональная история о человеческом разуме.</li>
        <li>Заставляет задуматься о ценности интеллекта и чувств.</li>
        <li>Одна из самых интересных книг о человечности.</li>
      </ul>
    </div>
  );
}

/*Кулинарный рецепт */
function Recipe() {
  return (
    <div className="card">
      <h2>Кулинарный рецепт</h2>
      <p><strong>Название:</strong> Яичница</p>

      <h4>Ингредиенты:</h4>
      <ul>
        <li>Яйца — 2 шт.</li>
        <li>Соль — по вкусу</li>
        <li>Масло — 1 ст. ложка</li>
      </ul>

      <h4>Приготовление:</h4>
      <ol>
        <li>Разогреть сковороду и добавить масло.</li>
        <li>Разбить яйца.</li>
        <li>Посолить и жарить 2–3 минуты.</li>
      </ol>
    </div>
  );
}

/* GreetingCard */
function GreetingCard({ name }) {
  return (
    <div className="card">
      <h2>Привет, {name}!</h2>
    </div>
  );
}

/* App*/
export default function App() {
  return (
    <div className="container">
      <CityInfo />
      <FavoriteBook />
      <Recipe />
      <GreetingCard name="Алексей" />
    </div>
  );
}
