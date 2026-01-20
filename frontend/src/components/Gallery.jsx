import React from "react";
import * as motion from "motion/react-client";
import "../css/gallery.css";

import character1 from "../assets/character1.jpg";
import character2 from "../assets/character2.jpg";
import character3 from "../assets/character3.jpg";

const Gallery = () => {
  const characters = [
    {
      id: 1,
      name: "Mystic Nova",
      image: character1,
      traits: ["Purple Energy", "Cosmic Powers"],
      rarity: "Legendary",
      colors: ["Purple", "Pink", "Silver"],
    },
    {
      id: 2,
      name: "Captain Thunder",
      image: character2,
      traits: ["Lightning Strike", , "Telekinesis"],
      rarity: "Epic",
      colors: ["Red", "Blue", "Gold"],
    },
    {
      id: 3,
      name: "Shadow Venom",
      image: character3,
      traits: ["Stealth", "Mind Control"],
      rarity: "Rare",
      colors: ["Green", "Yellow", "Black"],
    },
  ];

  return (
    <section id="collection" className="gallery-section">
      <div className="gallery-container">
        {/* Section Header */}
        <div className="gallery-header">
          <h2 className="gallery-title">CHROMICS COLLECTION</h2>
          <div className="gallery-tagline">
            <p>
              Meet some of our legendary heroes! Each with unique traits, and
              backstories.
            </p>
          </div>
        </div>

        {/* Character Grid */}
        <div className="gallery-grid">
          {characters.map((character, index) => (
            <div
              key={character.id}
              className="gallery-card"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Character Image */}
              <div className="character-img-wrapper">
                <img
                  src={character.image}
                  alt={character.name}
                  className="character-img"
                />
                <div className="rarity-badge">
                  <span>{character.rarity}</span>
                </div>
              </div>

              {/* Character Info */}
              <h3 className="character-name">{character.name}</h3>

              {/* Traits */}
              <div className="traits">
                <h4>TRAITS:</h4>
                <div className="traits-list">
                  {character.traits.map((trait, i) => (
                    <span key={i} className="trait">
                      {trait}
                    </span>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div className="colors">
                <h4>COLORS:</h4>
                <div className="colors-list">
                  {character.colors.map((color, i) => (
                    <span key={i} className="color">
                      {color}
                    </span>
                  ))}
                </div>
              </div>

              <button className="btn-panel">View Details</button>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="gallery-footer">
          <motion.button
            className="btn-accent"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.85 }}
          >
            Explore Full Collection
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
