import React from 'react';
import Header from '../../components/Header/Header';
import './Home.css';

const Home = () => {
  return (
    <>
      <Header />
      <section className="home-content container">
        <h2>Welcome to BookHub 📚</h2>
        <p>
          Discover your next favorite book with <strong>BookHub</strong> — 
          a simple and powerful book search platform built using the Open Library API.
        </p>

        <div className="features grid">
          <div className="feature-card">
            <h3>🔍 Search Books</h3>
            <p>Find books by title, author, or subject in seconds.</p>
          </div>

          <div className="feature-card">
            <h3>📖 Learn Instantly</h3>
            <p>Get details about each book, including editions, topics, and descriptions.</p>
          </div>

          <div className="feature-card">
            <h3>❤️ Save Time</h3>
            <p>Our fast, clean interface helps you explore with ease.</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
