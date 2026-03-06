const HeroSection = () => {
  return (
    <main className="hero container">
      <div className="hero-content">
        <h1>YOUR FEET DESERVE THE BEST</h1>
        <p>
          Discover the perfect blend of comfort and style with our premium
          footwear collection.
        </p>

        <div className="hero-btn">
          <button>Shop Now</button>
          <button className="secondary-btn">Category</button>
        </div>

        <div className="hero-social">
          <p>Also Available On</p>
          <div className="social-icons">
          
            <img src="/images/amazon.png" alt="Amazon Icon" />
            <img src="/images/flipkart.png" alt="Flipkart Icon" />

          </div>
        </div>
      </div>

      <div className="hero-image">
                 <img src="/images/image1.png" alt="Hero Image" />
      </div>
    </main>
  );
};

export default HeroSection;