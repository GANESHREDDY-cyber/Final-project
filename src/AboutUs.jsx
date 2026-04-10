import React from 'react';

function AboutUs() {
  return (
    <div className="about-us">
      <h2>About Paradise Nursery</h2>
      <p>
        Welcome to Paradise Nursery, where green dreams come to life! Founded by passionate plant
        enthusiasts, we are dedicated to bringing the beauty and tranquility of nature into your home.
        Our carefully curated collection of house plants is grown sustainably and shipped with love,
        ensuring every plant arrives healthy and ready to thrive.
      </p>
      <p>
        Whether you're a seasoned plant parent or just starting your green journey, we have the
        perfect plant for you. From air-purifying champions to stunning tropical statement pieces,
        Paradise Nursery is your one-stop destination for all things green.
      </p>
      <div className="about-features">
        <div className="about-feature">
          <span>🌱</span>
          <strong>Sustainably Grown</strong>
          <p>Eco-friendly practices from seed to delivery.</p>
        </div>
        <div className="about-feature">
          <span>📦</span>
          <strong>Safe Delivery</strong>
          <p>Carefully packaged so every plant arrives perfect.</p>
        </div>
        <div className="about-feature">
          <span>💚</span>
          <strong>Expert Care Tips</strong>
          <p>Every plant comes with a personalized care guide.</p>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
