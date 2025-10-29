import React from 'react'
import Navbar from '../Navbar/Navbar'
import SearchForm from '../Searchform/SearchForm'
import './Header.css'

const Header = () => {
  return (
    <div className='holder'>
      <header className='header'>
        <Navbar />
        <div className='header-content flex flex-col text-center text-white'>
            <h2 className='header-title'>Find your book of choice.</h2><br />
            <p className='header-text fs-18 fw-3'>
                Discover a world full of stories, knowledge, and imagination — all in one place.
                With Book Explorer, you can easily search for your favorite books and find new ones to add to your reading list.

                Whether you're a student, a casual reader, or a book lover, our app helps you explore millions of books by title, author, or edition.
            </p>
            <SearchForm />
        </div>
      </header>
    </div>
  )
}

export default Header
