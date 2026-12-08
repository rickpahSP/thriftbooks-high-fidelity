import { Header } from "../components/Header";
import type { Book, View } from "../data/books";

const tiers = ["Reader", "Bookworm", "Literati", "Literati Elite"];

const benefits = [
  { label: "Spend per year", values: ["Free", "$75", "$150", "$250"] },
  { section: "POINTS" },
  {
    label: "Used books",
    values: ["$1 = 8 points", "$1 = 10 points", "$1 = 12 points", "$1 = 14 points"],
  },
  {
    label: "New books",
    values: ["$1 = 4 points", "$1 = 5 points", "$1 = 6 points", "$1 = 7 points"],
  },
  {
    label: "Free Book Reward Value",
    values: [
      "500 points = Free $6 book",
      "500 points = Free $7 book",
      "500 points = Free $8 book",
      "500 points = Free $8 book",
    ],
  },
  { section: "EXTRAS" },
  {
    label: "Graduate to next tier",
    values: ["Free Book Reward", "Free Book Reward", "Free Book Reward", "Free Book Reward"],
  },
  {
    label: "Birthday gift",
    values: ["100 points", "200 points", "Free Book Reward", "Free Book Reward"],
  },
  { label: "Personal double points day", values: ["—", "1x /yr", "2x /yr", "3x /yr"] },
  { label: "Early access to back-in-stock books", values: ["X", "✓", "✓", "✓"] },
];

export default function BenefitsPage({
  onNavigate,
}: {
  onNavigate: (view: View, book?: Book) => void;
}) {
  return (
    <>
      <Header onNavigate={onNavigate} showBack backView="rewards" />
      <main className="benefits-page">
        <div className="benefits-heading">
          <span className="eyebrow">ReadingRewards</span>
          <h1>Membership benefits</h1>
          <p>Compare the perks at every tier.</p>
        </div>
        <div className="benefits-table-wrap">
          <table className="benefits-table">
            <caption className="sr-only">
              ReadingRewards benefits by membership tier. Reader is your current tier.
            </caption>
            <thead>
              <tr>
                <th scope="col">Benefits</th>
                {tiers.map((tier, index) => (
                  <th
                    className={index === 0 ? "current-tier" : undefined}
                    scope="col"
                    key={tier}
                  >
                    {tier}
                    {index === 0 && <span className="tier-label">Your tier</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {benefits.map((benefit) =>
                "section" in benefit ? (
                  <tr className="benefits-section" key={benefit.section}>
                    <th colSpan={5} scope="colgroup">
                      {benefit.section}
                    </th>
                  </tr>
                ) : (
                  <tr key={benefit.label}>
                    <th scope="row">{benefit.label}</th>
                    {benefit.values.map((value, index) => (
                      <td className={index === 0 ? "current-tier" : undefined} key={tiers[index]}>
                        {value}
                      </td>
                    ))}
                  </tr>
                ),
              )}
            </tbody>
          </table>
        </div>
      </main>
    </>
  );
}
