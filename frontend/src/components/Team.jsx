import React from "react";
import "../css/team.css";

import chromics2_ from "../assets/chromics2_.jpg";
import ace_pfp from "../assets/ace_pfp.jpg";
// import misst_pfp from "../assets/misst_pfp.jpg";
import captzz_pfp from "../assets/captzz_pfp.jpg";
import saintt_pfp from "../assets/saintt_pfp.jpg";
import cmdefi_pfp from "../assets/cmdefi_pfp.jpg";
import darlington_pfp from "../assets/darlington_pfp.jpg";
import haydar_pfp from "../assets/haydar_pfp.jpg";
import collins_pfp from "../assets/collins_pfp.jpg";
const Team = () => {
  const teamMembers = [
    {
      name: "ACE♠️",
      role: "Founder & Artist",
      bio: "           . ",
      avatar: ace_pfp,
      social: "@Am_AceArt",
    },
    // {
    //   name: "______",
    //   role: "",
    //   bio: "",
    //   avatar: misst_pfp,
    //   social: "",
    // },
    {
      name: "CAPTZZ 𖠂",
      role: "Community Manager",
      bio: "           . ",
      avatar: captzz_pfp,
      social: "@cap_tzzz",
    },
    {
      name: "SAINTT",
      role: "Community Mod",
      bio: "           . ",
      avatar: saintt_pfp,
      social: "@Saintt076",
    },

    {
      name: "HAYDAR",
      role: "Project Advisor",
      bio: "           . ",
      avatar: haydar_pfp,
      social: "@Haydar_web3",
    },
    {
      name: "DARLINGTON",
      role: "Marketing Lead",
      bio: "           . ",
      avatar: darlington_pfp,
      social: "@chiagoziedarli2",
    },
    {
      name: "CLONE",
      role: "Community Mod",
      bio: "           . ",
      avatar: cmdefi_pfp,
      social: "@Cmdefi1244",
    },
    {
      name: "COLLINS",
      role: "Developer",
      bio: "           . ",
      avatar: collins_pfp,
      social: "@3TRIPLE_c",
    },

    // {
    //   name: "Luna Cosmic",
    //   role: "Marketing Lead",
    //   bio: "Digital marketing expert with passion for storytelling and brand development.",
    //   avatar: "🌟",
    //   social: "@lunacosmic",
    // },
  ];

  return (
    <section id="team" className="team">
      <div className="team-overlay"></div>
      <div
        className="team-bg"
      ></div>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="team-title">MEET OUR TEAM</h2>
          <div className="speech-bubble">
            <p>The Mythic Team behind Chromics NFT!</p>
          </div>
        </div>
      
        <div className="team-grid">
          {teamMembers.map((member, index) => {
            const username = member.social.replace("@", "");
            const profileUrl = `https://x.com/${username}`;
            return (
              <div
                key={index}
                className="team-card "
                style={{
                  animationDelay: `${index * 0.1}s`,
                  backgroundImage: `url(${member.avatar})`, // background image
                }}
              >
                {/* Name & Role */}
                <h3 className="team-name">{member.name}</h3>
          
                <button>
                  {" "}
                  <a
                    href={profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="team-social"
                    // variant="ghost"
                  >
                    {member.social}
                  </a>
                </button>
                <div className="role-tag">{member.role}</div>
              </div>
            );
          })}
        </div>
        {/* Call to Action */}
        <div className="cta">
          <div className="cta-box ">
            <h3 className="cta-title">Want to Join Our Team?</h3>
            <p className="cta-text">
              We're always looking for talented heroes!
            </p>
            <button variant="accent" size="lg">
              Apply Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
