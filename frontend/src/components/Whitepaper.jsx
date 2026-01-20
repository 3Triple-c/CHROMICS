import React, { useState } from "react";
import HTMLFlipBook from "react-pageflip";
import { motion } from "framer-motion";
import "../css/whitepaper.css";
const Whitepaper = () => {
  const [showBook,setShowBook] = useState(false);

  const handleViewOnline = () =>setShowBook(!showBook)
  return (
    <section id="whitepaper" className="whitepaper-section">
      <div className="whitepaper-container">
        {/* Section Header */}
        <div className="whitepaper-header">
          <h2 className="whitepaper-title">THE COMIC CODEX</h2>
          <div className="speech-bubble">
            <p className="whitepaper-subtitle">
              Dive deep into the Comic Heroes universe, tokenomics, and roadmap!
            </p>
          </div>
        </div>

        
        <div className="whitepaper-grid">
          {/* Preview Content */}
          <div className="whitepaper-content">
            <div className="comic-panel">
              <h3 className="whitepaper-heading primary">
                <span className="icon">🌟</span>
                Project Vision
              </h3>
              <p className="whitepaper-text">
                Creating the ultimate comic book NFT experience with interactive
                storytelling, community governance, and cross-platform utility.
              </p>
            </div>

            <div className="comic-panel">
              <h3 className="whitepaper-heading secondary">
                <span className="icon">⚡</span>
                Tokenomics
              </h3>
              <ul className="whitepaper-list">
                <li>• 10,000 unique Comic Heroes</li>
                <li>• 150+ hand-drawn traits</li>
                <li>• Royalties for creators</li>
                <li>• DAO governance tokens</li>
              </ul>
            </div>

            <div className="comic-panel">
              <h3 className="whitepaper-heading accent">
                <span className="icon">🗺️</span>
                Roadmap 2024
              </h3>
              <ul className="whitepaper-list">
                <li>✅ Q1: Collection Launch</li>
                <li>⚡ Q2: Comic Series Release</li>
                <li>🎮 Q3: Gaming Integration</li>
                <li>🌐 Q4: Metaverse Expansion</li>
              </ul>
            </div>
          </div>

          {/* Whitepaper Document Preview */}
          <div className="whitepaper-preview">
            <div className="comic-panel document-preview">
              <div className="doc-icon animate-float">📜</div>
              <h3 className="whitepaper-heading primary">
                COMPLETE WHITEPAPER
              </h3>
              <p className="whitepaper-text">
                Comprehensive 50-page document covering:
              </p>
              <ul className="whitepaper-list bold">
                <li>📖 Story & Lore</li>
              </ul>
              <div className="button-group">
                <button>Download PDF</button>
                <button>View Online</button>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Resources */}
        <div className="whitepaper-resources">
          <div className="comic-panel resource primary">
            <div className="resource-icon">📊</div>
            <h4 className="resource-title primary">Market Analysis</h4>
            <p className="resource-text">
              Detailed market research and competitive analysis
            </p>
            <button variant="ghost">View Report</button>
          </div>

          <div className="comic-panel resource secondary">
            <div className="resource-icon">🛡️</div>
            <h4 className="resource-title secondary">Security Audit</h4>
            <p className="resource-text">
              Smart contract audit by leading security firms
            </p>
            <button variant="ghost">View Audit</button>
          </div>

          <div className="comic-panel resource accent">
            <div className="resource-icon">📈</div>
            <h4 className="resource-title accent">Litepaper</h4>
            <p className="resource-text">Quick overview for busy heroes</p>
            <button variant="ghost">Quick Read</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Whitepaper;
