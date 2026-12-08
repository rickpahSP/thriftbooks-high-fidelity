import { Header, Icon } from "../components/Header";
import type { Book, View } from "../data/books";

export default function RewardsPage({ onNavigate }: { onNavigate: (view: View, book?: Book) => void }) {
  return (
    <>
      <Header onNavigate={onNavigate} showBack />
      <main className="rewards-page">
        <div className="rewards-title">
          <span>ThriftBooks</span>
          <h1>ReadingRewards</h1>
        </div>
        <section className="overview">
          <span className="eyebrow">Your reading pays off</span>
          <h2>My Overview</h2>
          <div className="progress-ring">
            <div>
              <strong>0</strong>
              <span>points from a</span>
              <b>
                FREE BOOK
                <br />
                REWARD
              </b>
            </div>
          </div>
        </section>
        <section className="status-panel">
          <div className="status-heading">
            <span className="reader-badge">
              <Icon name="star" size={28} />
            </span>
            <div>
              <p>
                Current status: <strong>Reader</strong>
              </p>
              <button className="text-link" onClick={() => onNavigate("benefits")}>
                View My benefits
              </button>
            </div>
          </div>
          <dl className="stats">
            <div>
              <dt>Available Rewards</dt>
              <dd>0</dd>
            </div>
            <div>
              <dt>Expiring Rewards</dt>
              <dd>0</dd>
            </div>
            <div>
              <dt>Points Balance</dt>
              <dd>600</dd>
            </div>
          </dl>
          <a href="#history">My points history</a>
          <div className="status-progress">
            <h3>2027 Status Progress</h3>
            <p>Spend $75 by 12/31/26 to unlock Bookworm perks.</p>
            <div>
              <span />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}