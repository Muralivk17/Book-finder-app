import React from 'react';
import "./About.css";
import aboutImg from "../../images/about-img.jpg";

const About = () => {
  return (
    <section className='about'>
      <div className='container'>
        <div className='section-title'>
          <h2>About</h2>
        </div>

        <div className='about-content grid'>
          <div className='about-img'>
            <img src={aboutImg} alt="About Book Explorer" />
          </div>

          <div className='about-text'>
            <h2 className='about-title fs-26 ls-1'>About Book Explorer</h2>
            
            <p className='fs-17'>
              Welcome to <strong>Book Explorer</strong> — your personal gateway to the world of stories, imagination, and discovery.
              Our mission is simple: to make it effortless for readers to find, explore, and fall in love with books that inspire them.
            </p>

            <p className='fs-17'>
              Whether you’re searching for timeless classics, educational resources, or the newest bestsellers, 
              Book Explorer connects you to millions of books from around the globe through the power of the 
              <strong> Open Library API</strong>. Type in a title or author name, and we’ll instantly bring you a curated list of results 
              complete with cover images, publication years, and edition details.
            </p>

            <p className='fs-17'>
              Our goal is not just to help you find books — but to help you discover *your next favorite read*. 
              We believe that every book holds the power to transform thinking, spark creativity, and open doors 
              to new perspectives. Book Explorer is built for readers, students, and lifelong learners who crave knowledge 
              and inspiration.
            </p>

            <p className='fs-17'>
              Book Explorer is lightweight, intuitive, and built using <strong>React.js</strong> — offering a seamless browsing experience. 
              We constantly aim to improve our features and expand our collection, so every search leads you to something 
              worth reading.
            </p>

            <h3 className='fs-20 mt-2'>✨ Our Core Values</h3>
            <ul className='fs-17'>
              <li>📖 Encouraging a love for reading and discovery</li>
              <li>🌍 Making knowledge accessible to everyone</li>
              <li>💡 Empowering learners with information and curiosity</li>
              <li>💻 Building with simplicity, speed, and reliability</li>
            </ul>

            <p className='fs-17'>
              Join us in celebrating the joy of reading.  
              With Book Explorer, every search opens a new chapter in your reading journey.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About;
