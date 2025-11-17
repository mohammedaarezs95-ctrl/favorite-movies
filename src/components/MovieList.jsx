import React from "react";
function moviesList() {
  return (
    <section className="movies-list">
        <h2 className="movies-list__heading">Featured Movies</h2>
        <ul className="movies-list__items">
            <li className="movies-list__item">The Shawshank Redemption</li>
            <li className="movies-list__item">The Godfather</li>
            <li className="movies-list__item">Inception</li>
            <li className="movies-list__item">The Dark Knight</li>
            <li className="movies-list__item">Pulp Fiction</li>
        </ul>
    </section>
  );
}

export default moviesList;