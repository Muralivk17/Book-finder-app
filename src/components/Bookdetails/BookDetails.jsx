import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft } from "react-icons/fa";
import Loading from "../Loader/Loader";
import coverImg from "../../images/cover_not_found.jpg";
import "./BookDetails.css";

const URL = "https://openlibrary.org/works/";

const BookDetails = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [book, setBook] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const getBookDetails = async () => {
      setLoading(true);
      try {
        const response = await fetch(`${URL}${id}.json`);
        const data = await response.json();
        console.log(data);

        if (data) {
          const {
            description,
            title,
            covers,
            subject_places,
            subject_times,
            subjects
          } = data;

          // ✅ Safely handle cases where description is string or object
          const bookDescription =
            typeof description === "string"
              ? description
              : description?.value || "No description available.";

          // ✅ Handle missing or invalid cover
          const coverImgUrl =
            covers && covers.length > 0
              ? `https://covers.openlibrary.org/b/id/${covers[0]}-L.jpg`
              : coverImg;

          const newBook = {
            title: title || "Untitled",
            description: bookDescription,
            cover_img: coverImgUrl,
            subject_places: subject_places?.join(", ") || "No subject places found",
            subject_times: subject_times?.join(", ") || "No subject times found",
            subjects: subjects?.join(", ") || "No subjects found"
          };

          setBook(newBook);
        } else {
          setBook(null);
        }
      } catch (error) {
        console.error("Error fetching book details:", error);
        setBook(null);
      } finally {
        setLoading(false);
      }
    };

    getBookDetails();
  }, [id]);

  if (loading) return <Loading />;

  if (!book) {
    return (
      <section className="book-details">
        <div className="container">
          <p className="error-msg">Book details not available.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="book-details">
      <div className="container">
        <button
          type="button"
          className="flex flex-c back-btn"
          onClick={() => navigate("/book")}
        >
          <FaArrowLeft size={22} />
          <span className="fs-18 fw-6">Go Back</span>
        </button>

        <div className="book-details-content grid">
          <div className="book-details-img">
            <img src={book.cover_img} alt={book.title || "Book cover"} />
          </div>

          <div className="book-details-info">
            <div className="book-details-item title">
              <span className="fw-6 fs-24">{book.title}</span>
            </div>
            <div className="book-details-item description">
              <span>{book.description}</span>
            </div>
            <div className="book-details-item">
              <span className="fw-6">Subject Places: </span>
              <span className="text-italic">{book.subject_places}</span>
            </div>
            <div className="book-details-item">
              <span className="fw-6">Subject Times: </span>
              <span className="text-italic">{book.subject_times}</span>
            </div>
            <div className="book-details-item">
              <span className="fw-6">Subjects: </span>
              <span>{book.subjects}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookDetails;
