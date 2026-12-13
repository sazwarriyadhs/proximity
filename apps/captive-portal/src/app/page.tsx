
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ??
  "http://localhost:3010/api/v1";

type Promotion = {
  id: string;
  name: string;
  type: string;
  status: string;
  rewardValue: string | number;
  durationMinutes: number;
  maxCoupons: number;
  issuedCoupons: number;
  rules?: {
    buyQuantity?: number;
    getQuantity?: number;
    getDiscountPercent?: number;
    couponValidityMinutes?: number;
  } | null;
  merchant: {
    id: string;
    name: string;
    slug: string;
    category: string;
  };
  location?: {
    id: string;
    name: string;
    address: string;
    city: string;
  } | null;
};

type ClaimedCoupon = {
  id: string;
  code: string;
  status: string;
  issuedAt: string;
  expiresAt: string;
  promotionId: string;
};

type ClaimResponse = {
  message: string;
  recovered: boolean;
  coupon: ClaimedCoupon;
  promotion: {
    id: string;
    name: string;
  };
};

function getCustomerRef() {
  const storageKey = "proximity-wifi-customer-ref";
  let customerRef = localStorage.getItem(storageKey);

  if (!customerRef) {
    customerRef = `DEMO-${crypto.randomUUID()}`;
    localStorage.setItem(storageKey, customerRef);
  }

  return customerRef;
}

function formatCountdown(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds,
  ).padStart(2, "0")}`;
}

export default function Home() {
  const [accepted, setAccepted] = useState(false);
  const [merchantName, setMerchantName] = useState("Kedai Nusantara");
  const [merchantLocation, setMerchantLocation] =
    useState("Bogor, Jawa Barat");
  const [wifiName, setWifiName] = useState("Guest WiFi");
  const [merchantSlug, setMerchantSlug] = useState("kedai-nusantara");

  const [promotion, setPromotion] = useState<Promotion | null>(null);
  const [coupon, setCoupon] = useState<ClaimedCoupon | null>(null);
  const [couponRecovered, setCouponRecovered] = useState(false);

  const [loadingPromotion, setLoadingPromotion] = useState(true);
  const [claiming, setClaiming] = useState(false);
  const [error, setError] = useState("");
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const readParam = (key: string, fallback: string) => {
      const value = params.get(key)?.trim();
      return value ? value.slice(0, 80) : fallback;
    };

    setMerchantName(readParam("merchant_name", "Kedai Nusantara"));
    setMerchantLocation(
      readParam("location_name", "Bogor, Jawa Barat"),
    );
    setWifiName(readParam("ssid", "Guest WiFi"));
    setMerchantSlug(
      readParam("merchant_slug", "kedai-nusantara"),
    );
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadPromotion() {
      setLoadingPromotion(true);
      setError("");

      try {
        const response = await fetch(
          `${API_BASE}/promotions/active`,
          { cache: "no-store" },
        );

        if (!response.ok) {
          throw new Error("Gagal mengambil promosi dari server.");
        }

        const promotions: Promotion[] = await response.json();

        const activePromotion = promotions.find(
          (item) =>
            item.merchant.slug === merchantSlug &&
            item.status === "ACTIVE",
        );

        if (!cancelled) {
          setPromotion(activePromotion ?? null);

          if (activePromotion) {
            setMerchantName(activePromotion.merchant.name);

            if (activePromotion.location?.city) {
              setMerchantLocation(
                activePromotion.location.city,
              );
            }
          }
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Tidak dapat terhubung ke server.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingPromotion(false);
        }
      }
    }

    loadPromotion();

    return () => {
      cancelled = true;
    };
  }, [merchantSlug]);

  useEffect(() => {
    if (!coupon?.expiresAt) {
      setCountdown(0);
      return;
    }

    const updateCountdown = () => {
      const remaining = Math.max(
        0,
        Math.floor(
          (new Date(coupon.expiresAt).getTime() - Date.now()) /
            1000,
        ),
      );

      setCountdown(remaining);
    };

    updateCountdown();

    const interval = window.setInterval(updateCountdown, 1000);

    return () => window.clearInterval(interval);
  }, [coupon]);

  async function handleClaimCoupon() {
    if (!accepted || !promotion || claiming) return;

    setClaiming(true);
    setError("");

    try {
      const customerRef = getCustomerRef();

      const response = await fetch(
        `${API_BASE}/promotions/${promotion.id}/claim`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ customerRef }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        const message = Array.isArray(result.message)
          ? result.message.join(", ")
          : result.message;

        throw new Error(
          message || "Kupon gagal diterbitkan.",
        );
      }

      const claimResult = result as ClaimResponse;

      setCoupon(claimResult.coupon);
      setCouponRecovered(claimResult.recovered);

      if (!claimResult.recovered) {
        setPromotion((current) =>
          current
            ? {
                ...current,
                issuedCoupons: current.issuedCoupons + 1,
              }
            : current,
        );
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat klaim kupon.",
      );
    } finally {
      setClaiming(false);
    }
  }

  const remainingCoupons = promotion
    ? Math.max(
        0,
        promotion.maxCoupons - promotion.issuedCoupons,
      )
    : 0;

  const isBogo = promotion?.type === "BOGO";

  const discountPercent =
    promotion?.rules?.getDiscountPercent ??
    Number(promotion?.rewardValue ?? 0);

  return (
    <main className="portal-shell">
      <header className="portal-header">
        <Image
          src="/branding/proximity-wifi-logo-square.png"
          alt="PROXIMITY WIFI"
          width={48}
          height={48}
          className="brand-logo"
        />

        <div>
          <div className="brand-name">PROXIMITY WIFI</div>
          <div className="brand-caption">
            LOCAL COMMERCE NETWORK
          </div>
        </div>

        <span className="online-indicator">WiFi</span>
      </header>

      <section className="merchant-card">
        <div className="merchant-label">WELCOME TO</div>
        <h1>{merchantName}</h1>

        <p className="merchant-location">
          {merchantLocation}
        </p>

        <div className="wifi-status">
          <span className="status-dot" />
          {wifiName} tersedia
        </div>
      </section>

      {loadingPromotion ? (
        <section className="promotion-card">
          <div className="promo-content">
            <p className="promo-kicker">
              PROXIMITY WIFI PROMOTION
            </p>
            <h2>Memuat promosi...</h2>
          </div>
        </section>
      ) : promotion ? (
        <section className="promotion-card">
          <div className="promo-topline">
            <span>EXCLUSIVE WIFI OFFER</span>
            <span className="promo-tag">LIMITED</span>
          </div>

          <div className="promo-content">
            <p className="promo-kicker">
              SPECIAL PROMOTION
            </p>

            {isBogo ? (
              <>
                <h2>
                  BUY {promotion.rules?.buyQuantity ?? 1}
                  <br />
                  GET SECOND
                </h2>

                <div className="discount">
                  {discountPercent}% OFF
                </div>
              </>
            ) : (
              <>
                <h2>{promotion.name}</h2>

                <div className="discount">
                  {discountPercent}% OFF
                </div>
              </>
            )}

            <p className="promo-description">
              {isBogo
                ? `Beli ${
                    promotion.rules?.buyQuantity ?? 1
                  } produk pilihan dan nikmati diskon ${discountPercent}% untuk produk kedua yang memenuhi syarat.`
                : promotion.name}
            </p>
          </div>

          <div className="promo-footer">
            <span>
              <strong>
                {promotion.rules?.couponValidityMinutes ??
                  promotion.durationMinutes} MENIT
              </strong>{" "}
              masa berlaku kupon
            </span>

            <span>
              <strong>{remainingCoupons}</strong> kupon tersedia
            </span>
          </div>
        </section>
      ) : (
        <section className="promotion-card">
          <div className="promo-content">
            <p className="promo-kicker">
              PROXIMITY WIFI
            </p>

            <h2>Belum ada promosi aktif</h2>

            <p className="promo-description">
              Silakan nikmati layanan WiFi atau kunjungi kami
              kembali untuk penawaran berikutnya.
            </p>
          </div>
        </section>
      )}

      <section className="claim-section">
        <h3>Nikmati penawaran spesial kami</h3>

        <p>
          Klaim kupon eksklusif sebelum menikmati akses
          internet. Tunjukkan kode kupon kepada kasir saat
          transaksi.
        </p>

        {coupon ? (
          <div className="coupon-result">
            <span className="coupon-label">
              KODE KUPON ANDA
            </span>

            <strong>{coupon.code}</strong>

            <small>
              Status: {coupon.status}
            </small>

            <small>
              {couponRecovered
                ? "Kupon aktif sebelumnya berhasil dipulihkan."
                : "Kupon baru berhasil diterbitkan."}
            </small>

            <small>
              {countdown > 0
                ? `Berlaku selama ${formatCountdown(countdown)} lagi`
                : "Masa berlaku kupon telah berakhir."}
            </small>
          </div>
        ) : (
          <button
            className="claim-button"
            disabled={
              !accepted ||
              !promotion ||
              remainingCoupons <= 0 ||
              claiming ||
              loadingPromotion
            }
            onClick={handleClaimCoupon}
          >
            {claiming
              ? "Menerbitkan Kupon..."
              : remainingCoupons <= 0 && promotion
                ? "Kupon Habis"
                : "Klaim Kupon Sekarang"}
          </button>
        )}

        {error && (
          <p role="alert" className="error-message">
            {error}
          </p>
        )}

        <label className="consent">
          <input
            type="checkbox"
            checked={accepted}
            onChange={(event) =>
              setAccepted(event.target.checked)
            }
            disabled={!!coupon}
          />

          <span>
            Saya menyetujui syarat penggunaan WiFi dan
            kebijakan privasi.
          </span>
        </label>
      </section>

      <button
        className="internet-button"
        onClick={() =>
          alert(
            "Integrasi autentikasi router WiFi akan dibuat pada tahap berikutnya.",
          )
        }
      >
        Lanjutkan ke Internet <span>→</span>
      </button>

      <footer className="portal-footer">
        <p>Powered by PROXIMITY WIFI</p>

        <span>
          Proximity Marketing & Local Commerce Network
        </span>
      </footer>
    </main>
  );
}
