
// import "../css/begin.css";

import React from "react";
import HTMLFlipBook from "react-pageflip";
import "../css/begin.css";

const PageCover = React.forwardRef(({ children }, ref) => (
  <div className="page page-cover" ref={ref} data-density="hard">
    <div className="page-content">
      <h2>{children}</h2>
    </div>
  </div>
));

const Page = React.forwardRef(({ number, children }, ref) => (
  <div className="page" ref={ref}>
    <div className="page-content">
      <h2 className="page-header">Page {number}</h2>
      <div className="page-text">{children}</div>
      <div className="page-footer">{number}</div>
    </div>
  </div>
));

const Begin = () => {
  const flipRef = React.useRef();

  return (
    <div className="book-container">
      <HTMLFlipBook
        width={550}
        height={733}
        size="stretch"
        minWidth={315}
        maxWidth={1000}
        minHeight={400}
        maxHeight={1533}
        showCover={true}
        className="chromics-book"
        ref={flipRef}
      >
        {/* Front Cover */}
        <PageCover>
          <div className="cover-text">
            <h1>Chromics: A Universe of Color</h1>
            <h3>Whitepaper v1.0</h3>
            <p>August 2025</p>
          </div>
        </PageCover>

        {/* Page 1 */}
        <Page number={1}>
          <h3>1. Introduction</h3>
          <p>
            Chromics is a story-driven NFT project that blends art, mystery, and community.
            At its core, Chromics is about colors brought to life — fragments of a cosmic spill
            that formed into unique beings. Each NFT is not just art but a piece of a living
            story, evolving with every chapter.
          </p>
        </Page>

        {/* Page 2 */}
        <Page number={2}>
          <h3>2. The Story</h3>
          <p>
            In Chromics, the story unfolds gradually. Holders unlock the narrative step by step,
            discovering anonymous characters and hidden details as the project evolves.
          </p>
          <p>
            Instead of a traditional comic, Chromics introduces the “Story Pages” — immersive
            drops that reveal new layers of the universe. Holders get exclusive access to these
            pages, each tied directly to NFT utility.
          </p>
        </Page>

        {/* Page 3 */}
        <Page number={3}>
          <h3>3. NFT Collection</h3>
          <p>
            The Chromics collection is limited to 5,000 unique NFTs, crafted to represent color,
            creativity, and identity.
          </p>
          <ul>
            <li>2,000 Customizable NFTs – Reserved for holders of the Story Pages.</li>
            <li>3,000 Main Collection NFTs – The core identity of Chromics.</li>
          </ul>
          <p>
            Each NFT is more than artwork — it’s a key to unlock story content, community perks,
            and future expansions.
          </p>
        </Page>

        {/* Page 4 */}
        <Page number={4}>
          <h3>4. Roadmap</h3>
          <ul>
            <li>Phase 1 – Foundation: Build community channels, share teasers.</li>
            <li>Phase 2 – Story Begins: Release first Story Page.</li>
            <li>Phase 3 – Customizable NFTs: Drop customizable NFTs tied to story ownership.</li>
            <li>Phase 4 – Expansion: Release second Story Page.</li>
            <li>Phase 5 – Main Collection Drop: Launch 3,000 NFTs.</li>
            <li>Phase 6 – Reveal & Story Climax: Final Story Page and anonymous character revealed.</li>
            <li>Phase 7 – Brand Growth: Merch, collabs.</li>
            <li>Phase 8 – Long-Term Vision: Comics, animation, and brand expansion.</li>
          </ul>
        </Page>

        {/* Page 5 */}
        <Page number={5}>
          <h3>5. Utility & Value for Holders</h3>
          <ul>
            <li>Exclusive Story Access</li>
            <li>Customizable NFTs</li>
            <li>Community Role</li>
            <li>Future Benefits: Merch, collabs, brand expansion</li>
          </ul>
        </Page>

        {/* Page 6 */}
        <Page number={6}>
          <h3>6. Community & Governance</h3>
          <p>
            The Chromics community is the heart of the project. Holders gain roles, exclusive
            spaces, and opportunities to shape how the universe grows. We believe in
            community-first storytelling.
          </p>
        </Page>

        {/* Page 7 */}
        <Page number={7}>
          <h3>7. Team</h3>
          <ul>
            <li>Founder / Visionary – Leading the project and vision.</li>
            <li>Artist(s) – Crafting the Chromics style.</li>
            <li>Community Managers – Building engagement.</li>
            <li>Advisors – Strategy and partnerships.</li>
          </ul>
          <p>(*Team may expand as the project grows.*)</p>
        </Page>

        {/* Page 8 */}
        <Page number={8}>
          <h3>8. Closing Statement</h3>
          <p>
            Chromics is more than art, more than NFTs, and more than a story. It is a living
            universe of colors. By joining, you don’t just collect — you co-create, evolve, and
            experience something bigger.
          </p>
          <p>Together, we bring color to the blockchain.</p>
        </Page>

        {/* Back Cover */}
        <PageCover>
          <div className="cover-text">
            <h2>THE END</h2>
          </div>
        </PageCover>
      </HTMLFlipBook>
    </div>
  );
};

export default Begin;