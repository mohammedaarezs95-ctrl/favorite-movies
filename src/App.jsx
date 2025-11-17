import React from "react";
import Header from "./components/header.jsx";
import Introduction from "./components/introduction.jsx";
import MoviesList from "./components/MovieList.jsx";
import MoviePreferences from "./components/MoviePreferences.jsx";

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <Introduction />
        <MoviesList />
        <MoviePreferences />
      </main>
    </div>
  );
}

export default App;