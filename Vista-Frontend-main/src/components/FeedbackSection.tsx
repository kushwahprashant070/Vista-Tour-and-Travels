import { useState, useEffect } from 'react';
import { FaUser } from 'react-icons/fa';
import '../styles/feedback.css';

const FeedbackSection = () => {
  const feedbacks = [
    {
      id: 1,
      avatar: <FaUser />,
      rating: 5,
      date: 'Vishal Kukreja',
      text: "I booked a Rajasthan trip through Vista Tour and Travels, and honestly, it turned out to be one of the best travel experiences I’ve had! From the majestic forts of Jaipur to the golden sand dunes of Jaisalmer, everything was super well-organized. The car was really comfortable, the driver was polite and helpful, and there were no surprise charges. Totally recommend them if you’re looking for a smooth, hassle-free trip!",
    },
    {
      id: 2,
      avatar: <FaUser />,
      rating: 5,
      date: 'Pooja Kumari',
      text: "We recently traveled to Manali and Shimla with Vista Tours, and it was a fantastic experience! The itinerary was spot on, covering all the must-see places. Our driver knew all the best local food spots and scenic routes, which really made the trip special. Definitely booking with them again!",
    },
    {
      id: 3,
      avatar: <FaUser />,
      rating: 4,
      date: 'Amit Sharma',
      text: "Our Uttarakhand trip was a dream come true! We explored Rishikesh, Mussoorie, and Nainital without a single worry. The car was in great condition, and our driver was super friendly and knew the routes well. The best part? We could customize the whole trip to match our schedule. Totally hassle-free and worth every penny—huge thanks to Vista Tours!",
    },
    {
      id: 4,
      avatar: <FaUser />,
      rating: 5,
      date: 'Sneha Verma',
      text: "I had a quick weekend getaway to Agra with Vista Tours, and it was perfect! They took care of everything—from a clean, comfy ride to timely visits to the Taj Mahal and Agra Fort. Our driver also suggested a great local spot for petha and street food. Super smooth and totally worth it!",
    },
    {
      id: 5,
      avatar: <FaUser />,
      rating: 5,
      date: 'Rahul Mehta',
      text: "Our Shimla-Manali trip with Vista Tours was beyond amazing. The hotels had great views, the cab was clean, and the driver felt more like a local guide. From snow activities in Solang Valley to shopping in Shimla’s Mall Road—it was all well-timed and hassle-free. Can’t wait to plan the next one!",
    },
    {
      id: 6,
      avatar: <FaUser />,
      rating: 5,
      date: 'Neha Saini',
      text: "We booked the Golden Triangle tour with Vista Tours, and they nailed it! Each city had its own charm, and our travel was seamless. The itinerary had a good mix of sightseeing and chill time. Everything from hotel check-ins to entry tickets was sorted. Truly a stress-free experience!",
    },
  ];

  const feedbacksPerPage = 2;
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = Math.ceil(feedbacks.length / feedbacksPerPage);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentPage((prev) => (prev + 1) % totalPages);
        setFade(true);
      }, 500); // wait for fade-out before switching
    }, 10000); // change every 5 seconds

    return () => clearInterval(interval);
  }, [totalPages]);

  const currentFeedbacks = feedbacks.slice(
    currentPage * feedbacksPerPage,
    (currentPage + 1) * feedbacksPerPage
  );

  const renderStars = (rating:number) => {
    return [...Array(5)].map((_, index) => (
      <span key={index} className={`star ${index < rating ? 'filled' : 'empty'}`}>★</span>
    ));
  };

  return (
    <div id="feedback-section" className="feedback-section">
      <h2>Thanks for giving us your feedback online.</h2>

      <div className={`feedback-container ${fade ? 'fade-in' : 'fade-out'}`}>
        {currentFeedbacks.map((feedback) => (
          <div key={feedback.id} className="feedback-card">
            <div className="feedback-header">
              <div className="avatar">{feedback.avatar}</div>
              <div className="rating">{renderStars(feedback.rating)}</div>
              <div className="date">{feedback.date}</div>
            </div>
            <div className="feedback-content">
              <p>{feedback.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="feedback-navigation">
        {[...Array(totalPages)].map((_, index) => (
          <span
            key={index}
            className={`nav-dot ${index === currentPage ? 'active' : ''}`}
            onClick={() => {
              setFade(false);
              setTimeout(() => {
                setCurrentPage(index);
                setFade(true);
              }, 500);
            }}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default FeedbackSection;
