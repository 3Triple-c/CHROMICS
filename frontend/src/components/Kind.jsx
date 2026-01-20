import React from "react";
import * as motion from "motion/react-client";
import "../css/kind.css";
import chromics1_ from "../assets/chromics1_.jpg";
const Kind = () => {
  return (
    <section className="kind">
      {/* Background Image */}
      <div
        className="kind-bg"
        style={{ backgroundImage: `url(${chromics1_})` }}
      ></div>

      {/* Gradient Overlay */}
      <div className="kind-overlay"></div>

      <div className="kind-content">
        <div className="kind-animate">
          {/* Main Title */}
          <h1 className="kind-title">
            <span className="kind-text-primary">CHROMICS</span>
            <br />
            <span className="kind-text-secondary">V1</span>
            <br />
            <span className="kind-text-accent">NFT</span>
          </h1>

          {/* Tagline */}
          <div className="kind-tagline">
            <p>
              Collect legendary comic book kindes with unique traits, and
              stories!
              <br />
              <span className="kind-highlight">
                5,000 unique characters
              </span>{" "}
              waiting to be discovered!
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="kind-buttons">
            <motion.button
              className="btn-kind"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.85 }}
            >
              MINT
            </motion.button>
          </div>

          {/* Stats */}
          <div className="kind-stats">
            <div className="stat-card">
              <div className="stat-value primary">5,000</div>
              <div className="stat-label">Total Supply</div>
            </div>
            <div className="stat-card">
              <div className="stat-value secondary">150+</div>
              <div className="stat-label">Unique Traits</div>
            </div>
            <div className="stat-card">
              <div className="stat-value accent">0.0026 ETH</div>
              <div className="stat-label">Mint Price</div>
            </div>
            <div className="stat-card">
              <div className="stat-value primary">SOON</div>
              <div className="stat-label">Minting</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Kind;
