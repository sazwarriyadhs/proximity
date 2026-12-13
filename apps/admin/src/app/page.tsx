"use client";

import Image from "next/image";
import Link from "next/link";
import LanguageSwitcher from "@/components/language-switcher";
import { useLanguage } from "@/components/language-provider";

export default function Home() {
  const { t } = useLanguage();

  const navigation = [
    { href: "/", icon: "▦", label: t("overview"), active: true },
    { href: "/merchant", icon: "⌂", label: t("merchant") },
    { href: "/wifi", icon: "📡", label: t("wifi") },
    { href: "/campaign", icon: "◈", label: t("campaign") },
    { href: "/promotion-engine", icon: "🎟", label: t("promotion") },
    { href: "/customers", icon: "♙", label: t("customers") },
    { href: "/coupon-redemption", icon: "▤", label: t("coupons") },
  ];

  const metrics = [
    { label: t("merchants"), value: "128", change: t("merchantsChange"), icon: "🏪" },
    { label: t("activeWifi"), value: "86", change: t("wifiChange"), icon: "📶" },
    { label: t("visitors"), value: "2.481", change: t("visitorsChange"), icon: "👥" },
    { label: t("redeemed"), value: "347", change: t("redeemedChange"), icon: "🎟️" },
  ];

  const campaigns = [
    { merchant: "Kopi Nusantara", category: t("categoryFood"), offer: "Buy 1 Get 1", status: "active", coupons: "14 / 20" },
    { merchant: "Urban Fashion", category: t("categoryFashion"), offer: "30% Discount", status: "active", coupons: "32 / 50" },
    { merchant: "Laundry Express", category: t("categoryService"), offer: "Cashback Rp10.000", status: "scheduled", coupons: "0 / 30" },
    { merchant: "Sinar Elektronik", category: t("categoryElectronics"), offer: "Rp25.000 Discount", status: "completed", coupons: "20 / 20" },
  ];

  const activities = [
    { title: t("newMerchant"), detail: "Toko Berkah • Retail", time: t("minutes5") },
    { title: t("campaignActivated"), detail: "Kopi Nusantara • 20 coupons", time: t("minutes18") },
    { title: t("couponRedeemed"), detail: "Urban Fashion • Rp45.000", time: t("minutes32") },
  ];

  return (
    <main className="dashboard-shell">
      <aside className="sidebar">
        <Link href="/" className="brand">
          <Image
            src="/branding/proximity-wifi-logo-square.png"
            alt="PROXIMITY WIFI"
            width={54}
            height={54}
            priority
            className="brand-icon"
          />
          <div>
            <div className="brand-name">PROXIMITY</div>
            <div className="brand-subtitle">WIFI NETWORK</div>
          </div>
        </Link>

        <div className="workspace-label">{t("workspace")}</div>

        <nav className="navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-item ${item.active ? "active" : ""}`}
            >
              <span>{item.icon}</span> {item.label}
            </Link>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="system-status">
            <span className="status-dot" /> {t("operational")}
          </div>
          <Link className="nav-item" href="/#settings">
            <span>⚙</span> {t("settings")}
          </Link>
          <div className="profile">
            <div className="avatar">PA</div>
            <div>
              <strong>{t("admin")}</strong>
              <small>{t("superAdmin")}</small>
            </div>
          </div>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            {t("platform")} <span>/</span> {t("overview")}
          </div>
          <div className="topbar-right">
            <LanguageSwitcher />
            <span className="environment"><i /> {t("development")}</span>
            <button className="icon-button" aria-label="Notifications">♧</button>
            <div className="top-avatar">PA</div>
          </div>
        </header>

        <div className="content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow">PROXIMITY MARKETING & LOCAL COMMERCE</div>
              <h1>{t("title")}</h1>
              <p>{t("subtitle")}</p>
            </div>
            <Link href="/merchant" className="primary-button">
              ＋ {t("addMerchant")}
            </Link>
          </section>

          <section className="hero-panel">
            <div className="hero-copy">
              <div className="hero-tag"><span /> PROXIMITY INTELLIGENCE</div>
              <h2>{t("heroTitle")}<br /><em>{t("heroTitle2")}</em></h2>
              <p>{t("heroDescription")}</p>
              <div className="hero-foot">
                <span>●</span> {t("heroFoot")}
              </div>
            </div>
            <div className="hero-visual">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="orbit orbit-three" />
              <div className="signal-core">⌁</div>
              <span className="signal-node node-one">🏪</span>
              <span className="signal-node node-two">📱</span>
              <span className="signal-node node-three">📶</span>
              <span className="signal-node node-four">🎟️</span>
            </div>
          </section>

          <section className="section-heading">
            <div>
              <h2>{t("networkIntelligence")}</h2>
              <p>{t("networkDescription")}</p>
            </div>
            <span className="period-label">{t("today")} ▾</span>
          </section>

          <section className="metrics-grid">
            {metrics.map((metric) => (
              <article className="metric-card" key={metric.label}>
                <div className="metric-top">
                  <span>{metric.label}</span>
                  <div className="metric-icon">{metric.icon}</div>
                </div>
                <div className="metric-value">{metric.value}</div>
                <div className="metric-change">{metric.change}</div>
              </article>
            ))}
          </section>

          <section className="lower-grid">
            <article className="panel campaign-panel">
              <div className="panel-heading">
                <div>
                  <h2>{t("monitoring")}</h2>
                  <p>{t("monitoringDescription")}</p>
                </div>
                <Link href="/campaign">{t("viewAll")} →</Link>
              </div>

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>{t("merchantColumn")}</th>
                      <th>{t("promotionColumn")}</th>
                      <th>{t("statusColumn")}</th>
                      <th>{t("couponColumn")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {campaigns.map((campaign) => (
                      <tr key={campaign.merchant}>
                        <td>
                          <strong>{campaign.merchant}</strong>
                          <small>{campaign.category}</small>
                        </td>
                        <td>{campaign.offer}</td>
                        <td>
                          <span className={`status-pill ${
                            campaign.status === "active"
                              ? "is-active"
                              : campaign.status === "completed"
                                ? "is-done"
                                : "is-scheduled"
                          }`}>
                            {campaign.status === "active"
                              ? t("active")
                              : campaign.status === "completed"
                                ? t("completed")
                                : t("scheduled")}
                          </span>
                        </td>
                        <td className="coupon-count">{campaign.coupons}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>

            <article className="panel activity-panel">
              <div className="panel-heading">
                <div>
                  <h2>{t("activity")}</h2>
                  <p>{t("activityDescription")}</p>
                </div>
              </div>
              <div className="activity-list">
                {activities.map((activity, index) => (
                  <div className="activity-item" key={activity.title}>
                    <div className={`activity-marker marker-${index}`} />
                    <div>
                      <strong>{activity.title}</strong>
                      <p>{activity.detail}</p>
                      <small>{activity.time}</small>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </section>

          <footer className="footer">
            <span>{t("footer")}</span>
            <span>DEVELOPMENT PREVIEW · DATA SIMULASI</span>
          </footer>
        </div>
      </section>
    </main>
  );
}
