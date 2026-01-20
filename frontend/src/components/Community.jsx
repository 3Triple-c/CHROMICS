import React from "react";
import "../css/community.css";
import universe from "../assets/universe.jpg";
import chromics3_ from "../assets/chromics3_.jpg";
const Community = () => {
  return (
    <section id="community" className="community-section">
      <div
        className="community-bg"
        style={{ backgroundImage: `url(${chromics3_})` }}
      ></div>
      {/* <div className="community-overlay"></div> */}
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="community-title">JOIN THE UNIVERSE!</h2>
          <div className="speech-bubble ">
            <p>
              Connect with fellow believers and stay updated on all things
              Chromics NFT!
            </p>
          </div>
        </div>

        {/* Community Stats */}
        <div className="stats-grid">
          <div className="stat-card comic-panel">
            <div className="stat-icon">🎮</div>
            <div className="stat-value primary">50+</div>
            <div className="stat-label">Discord Members</div>
          </div>

          <div className="stat-card comic-panel">
            <div className="stat-icon">𝕏</div>
            <div className="stat-value secondary">100+</div>
            <div className="stat-label">Twitter Followers</div>
          </div>

          <div className="stat-card comic-panel">
            <div className="stat-icon">🖼️</div>
            <div className="stat-value accent">10+</div>
            <div className="stat-label">NFT Holders</div>
          </div>
        </div>

        {/* Community Features */}
        <div className="features-grid">
          {/* Discord Section */}
          <div className="feature-card comic-panel discord">
            <div className="feature-header">
              <div className="feature-icon">🎮</div>
              <h3 className="feature-title primary">Discord Community</h3>
            </div>
            <ul className="feature-list">
              <li>
                <span className="emoji">⚡</span> Daily events and giveaways
              </li>
              <li>
                <span className="emoji">🎨</span> Exclusive art reveals
              </li>
              <li>
                <span className="emoji">🏆</span> Hero battles and competitions
              </li>
              <li>
                <span className="emoji">💎</span> Holder-only channels
              </li>
            </ul>
            <button variant="comic" size="lg" className="w-full">
              <a
                href="https://t.co/JuA8e4Z6L7"
                target="_blank"
                rel="noopener noreferrer"
                className=""
              >
                🚀 Join Discord
              </a>
            </button>
          </div>

          {/* Twitter Section */}
          <div className="feature-card comic-panel twitter">
            <div className="feature-header">
              <div className="feature-icon">𝕏</div>
              <h3 className="feature-title secondary">Twitter Updates</h3>
            </div>
            <ul className="feature-list">
              <li>
                <span className="emoji">📢</span> Latest announcements
              </li>
              <li>
                <span className="emoji">🎭</span> Character spotlights
              </li>
              <li>
                <span className="emoji">🔥</span> Community highlights
              </li>
              <li>
                <span className="emoji">📊</span> Market insights
              </li>
            </ul>
            <button variant="accent" size="lg" className="w-full">
              <a
                href="https://x.com/chromics_NFTs"
                target="_blank"
                rel="noopener noreferrer"
                className=""
              >
                𝕏 Follow Us
              </a>
            </button>
          </div>
        </div>

       
      
      </div>
    </section>
  );
};

export default Community;
