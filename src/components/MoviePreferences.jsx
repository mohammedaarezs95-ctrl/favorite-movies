import React from "react";
function moviepreferences() {
  return (
    <section className="movie-preferences">
        <h2 className="movie-preferences__heading">My Movie Preferences</h2>
        <ul className="movie-preferences__list">
            <li className="movie-preferences__item">Genre: Drama, Action, Sci-Fi</li>
            <li className="movie-preferences__item">Favorite Directors: Christopher Nolan, Steven Spielberg</li>
            <li className="movie-preferences__item">Favorite Actors: Leonardo DiCaprio, Meryl Streep</li>
            <li className="movie-preferences__item">Preferred Language: English</li>
            <li className="movie-preferences__item">Watching Time: Evenings and Weekends</li>
        </ul>
    </section>
  );
}
export default moviepreferences;