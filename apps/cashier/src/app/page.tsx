
"use client";

import Image from "next/image";
import { useState } from "react";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ??
  "http://localhost:3010/api/v1";


type Coupon = {
  code: string;
  status: "ISSUED" | "RESERVED" | "REDEEMED" | "EXPIRED" | "CANCELLED";
  issuedAt: string;
  expiresAt: string | null;
  promotion: {
    id: string;
    name: string;
    type: string;
    status: string;
    startsAt?: string | null;
    endsAt?: string | null;
    merchant: {
      name: string;
      status: string;
    };
  };
};

type RedemptionResponse = {
  expired: boolean;
  message?: string;
  coupon?: {
    code: string;
    status: string;
    redeemedAt: string;
  };
  promotion?: {
    id: string;
    name: string;
  };
  redemption?: {
    id: string;

    redeemedAt: string;
  };
};

function formatDate(value: string | null) {
  if (!value) return "-";

  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Jakarta",
  }).format(new Date(value));
}


function getStatusLabel(status: string) {
  const labels: Record<string, string> = {
    ISSUED: "Belum digunakan",
    RESERVED: "Sedang diproses",
    REDEEMED: "Sudah ditukarkan",
    EXPIRED: "Kedaluwarsa",
    CANCELLED: "Dibatalkan",
  };

  return labels[status] ?? status;
}

export default function CashierPage() {
  const [code, setCode] = useState("");
  const [receiptRef, setReceiptRef] = useState("");

  const [coupon, setCoupon] = useState<Coupon | null>(null);
  const [redemption, setRedemption] =
    useState<RedemptionResponse | null>(null);

  const [loading, setLoading] = useState(false);
  const [redeeming, setRedeeming] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function validateCoupon() {
    const normalizedCode = code.trim().toUpperCase();

    if (!normalizedCode) {
      setError("Masukkan kode kupon terlebih dahulu.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");
    setCoupon(null);
    setRedemption(null);

    try {
      const response = await fetch(
        `${API_BASE}/coupons/${encodeURIComponent(normalizedCode)}`,
        {
          cache: "no-store",
          credentials: "include",
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Kupon tidak ditemukan.",
        );
      }

      setCoupon(result as Coupon);
      setSuccess("Informasi kupon berhasil dimuat.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Tidak dapat memvalidasi kupon.",
      );
    } finally {
      setLoading(false);
    }
  }

  async function redeemCoupon() {
    if (!coupon || coupon.status !== "ISSUED") return;


    setRedeeming(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(
        `${API_BASE}/coupons/${encodeURIComponent(coupon.code)}/redeem`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...(receiptRef.trim()
              ? { receiptRef: receiptRef.trim() }
              : {}),
          }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Kupon gagal ditukarkan.",
        );
      }

      const redemptionResult =
        result as RedemptionResponse;

      if (redemptionResult.expired) {
        setCoupon((current) =>
          current ? { ...current, status: "EXPIRED" } : null,
        );
        throw new Error("Kupon sudah kedaluwarsa.");
      }

      setRedemption(redemptionResult);

      setCoupon((current) =>
        current
          ? { ...current, status: "REDEEMED" }
          : null,
      );

      setSuccess("Kupon berhasil ditukarkan!");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat menukarkan kupon.",
      );
    } finally {
      setRedeeming(false);
    }
  }

  function resetForm() {
    setCode("");
    setCoupon(null);
    setRedemption(null);
    setReceiptRef("");
    setError("");
    setSuccess("");
  }

  const canRedeem =
    coupon?.status === "ISSUED" &&
    !redemption &&
    !redeeming;

  return (
    <main className="min-h-screen bg-[#F4F7F1] text-[#173D25]">
      <header className="border-b border-[#E1E9DD] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <Image
              src="/branding/proximity-wifi-logo-square.png"
              alt="PROXIMITY WIFI"
              width={48}
              height={48}
              priority
              className="rounded-xl"
            />

            <div>
              <h1 className="text-lg font-black tracking-tight">
                PROXIMITY WIFI
              </h1>
              <p className="text-[10px] font-bold tracking-[0.18em] text-[#78917D]">
                CASHIER MANAGEMENT
              </p>
            </div>
          </div>

          <div className="rounded-full bg-[#EAF5E5] px-3 py-2 text-xs font-bold text-[#34752F]">
            KASIR ONLINE
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 lg:grid-cols-[1fr_0.85fr]">
        <section className="space-y-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#79A34C]">
              Merchant Operations
            </p>

            <h2 className="mt-2 text-3xl font-black tracking-tight">
              Validasi Kupon
            </h2>

            <p className="mt-2 text-sm text-[#718276]">
              Periksa keabsahan kupon pelanggan sebelum
              melakukan penukaran.
            </p>
          </div>

          <section className="rounded-3xl border border-[#E1E9DD] bg-white p-6 shadow-sm">
            <label className="mb-2 block text-sm font-bold">
              Kode Kupon
            </label>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                value={code}
                onChange={(event) =>
                  setCode(event.target.value.toUpperCase())
                }
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    validateCoupon();
                  }
                }}
                placeholder="PXM-XXXXXXXXXXXX"
                autoComplete="off"
                className="min-w-0 flex-1 rounded-xl border border-[#DCE6D8] bg-[#FAFCF9] px-4 py-4 font-mono text-lg font-bold uppercase outline-none transition focus:border-[#61AD02] focus:ring-2 focus:ring-[#61AD02]/15"
              />

              <button
                onClick={validateCoupon}
                disabled={loading || !code.trim()}
                className="rounded-xl bg-[#174D2A] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#236638] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Memeriksa..." : "Validasi"}
              </button>
            </div>

            <p className="mt-3 text-xs text-[#8A9A8C]">
              Masukkan kode yang diberikan pelanggan dari
              Captive Portal.
            </p>
          </section>

          {error && (
            <div
              role="alert"
              className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700"
            >
              {error}
            </div>
          )}

          {success && (
            <div
              role="status"
              className="rounded-2xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-800"
            >
              {success}
            </div>
          )}

          {coupon && (
            <section className="overflow-hidden rounded-3xl border border-[#E1E9DD] bg-white shadow-sm">
              <div className="bg-[#174D2A] p-6 text-white">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#B9DCA7]">
                    Coupon Information
                  </span>

                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                      coupon.status === "ISSUED"
                        ? "bg-[#C9F3AE] text-[#174D2A]"
                        : "bg-white/15 text-white"
                    }`}
                  >
                    {getStatusLabel(coupon.status)}
                  </span>
                </div>

                <h3 className="mt-5 break-all font-mono text-2xl font-black tracking-wide">
                  {coupon.code}
                </h3>

                <p className="mt-2 text-sm text-[#D0E5CC]">
                  {coupon.promotion.name}
                </p>
              </div>

              <div className="space-y-4 p-6">
                <div className="flex justify-between gap-4 border-b border-[#EDF1EA] pb-3">
                  <span className="text-sm text-[#829085]">
                    Merchant
                  </span>
                  <strong className="text-right text-sm">
                    {coupon.promotion.merchant.name}
                  </strong>
                </div>

                <div className="flex justify-between gap-4 border-b border-[#EDF1EA] pb-3">
                  <span className="text-sm text-[#829085]">
                    Tipe promosi
                  </span>
                  <strong className="text-sm">
                    {coupon.promotion.type}
                  </strong>
                </div>

                <div className="flex justify-between gap-4 border-b border-[#EDF1EA] pb-3">
                  <span className="text-sm text-[#829085]">
                    Diterbitkan
                  </span>
                  <strong className="text-right text-sm">
                    {formatDate(coupon.issuedAt)}
                  </strong>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-sm text-[#829085]">
                    Kedaluwarsa
                  </span>
                  <strong className="text-right text-sm">
                    {formatDate(coupon.expiresAt)}
                  </strong>
                </div>

                {coupon.status === "ISSUED" && (
                  <div className="rounded-xl bg-[#EFF7E9] p-4 text-sm text-[#356D32]">
                    <strong>Kupon valid.</strong>
                    <p className="mt-1">
                      Kupon masih berstatus ISSUED dan dapat
                      diproses untuk penukaran.
                    </p>
                  </div>
                )}

                {coupon.status === "REDEEMED" && (
                  <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
                    Kupon sudah pernah ditukarkan dan tidak
                    dapat digunakan kembali.
                  </div>
                )}

                {coupon.status === "EXPIRED" && (
                  <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
                    Masa berlaku kupon sudah berakhir.
                  </div>
                )}

                {coupon.status === "CANCELLED" && (
                  <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
                    Kupon sudah dibatalkan.
                  </div>
                )}

                {coupon.status === "RESERVED" && (
                  <div className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
                    Kupon sedang dalam proses reservasi.
                  </div>
                )}
              </div>
            </section>
          )}
        </section>

        <aside className="space-y-6">
          <section className="rounded-3xl border border-[#E1E9DD] bg-white p-6 shadow-sm">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#79A34C]">
                Redemption Terminal
              </p>

              <h3 className="mt-2 text-xl font-black">
                Penukaran Kupon
              </h3>

              <p className="mt-2 text-sm text-[#829085]">
                Lengkapi informasi transaksi untuk mencatat
                penukaran kupon.
              </p>
            </div>

            <div className="mt-6 space-y-4">

              <div>
                <label className="mb-2 block text-sm font-bold">
                  Referensi Transaksi
                </label>

                <input
                  value={receiptRef}
                  onChange={(event) =>
                    setReceiptRef(event.target.value)
                  }
                  placeholder="Contoh: TRX-2026-0001"
                  className="w-full rounded-xl border border-[#DCE6D8] bg-[#FAFCF9] px-4 py-3 text-sm outline-none focus:border-[#61AD02]"
                />
              </div>


              <button
                onClick={redeemCoupon}
                disabled={!canRedeem}
                className="w-full rounded-xl bg-[#61AD02] px-5 py-4 text-sm font-black text-white transition hover:bg-[#4D9200] disabled:cursor-not-allowed disabled:bg-gray-300"
              >
                {redeeming
                  ? "Memproses Penukaran..."
                  : "REDEEM KUPON"}
              </button>

              <button
                onClick={resetForm}
                className="w-full rounded-xl border border-[#DCE6D8] px-5 py-3 text-sm font-bold text-[#55715B] transition hover:bg-[#F4F7F1]"
              >
                Transaksi Berikutnya
              </button>
            </div>
          </section>

          {redemption && (
            <section className="rounded-3xl border border-green-200 bg-green-50 p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-200 text-2xl text-green-800">
                  ✓
                </div>

                <div>
                  <h3 className="font-black text-green-900">
                    Transaksi Berhasil
                  </h3>
                  <p className="text-xs text-green-700">
                    Kupon berhasil ditukarkan.
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3 border-t border-green-200 pt-4">
                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-green-800">
                    Kode kupon
                  </span>
                  <strong className="font-mono">
                    {redemption.coupon?.code}
                  </strong>
                </div>


                <div className="flex justify-between gap-3 text-sm">
                  <span className="text-green-800">
                    Waktu penukaran
                  </span>
                  <strong className="text-right">
                    {formatDate(
                      redemption.coupon?.redeemedAt ?? "",
                    )}
                  </strong>
                </div>
              </div>
            </section>
          )}

          <section className="rounded-2xl bg-[#174D2A] p-5 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#B9DCA7]">
              Merchant
            </p>
            <h3 className="mt-2 text-lg font-black">
              Kedai Nusantara
            </h3>
            <p className="mt-1 text-sm text-[#D0E5CC]">
              Cimahpar, Bogor Utara
            </p>
            <div className="mt-4 border-t border-white/15 pt-3 text-xs text-[#D0E5CC]">
              Powered by PROXIMITY WIFI
            </div>
          </section>
        </aside>
      </div>

      <footer className="border-t border-[#E1E9DD] bg-white px-5 py-5 text-center text-xs text-[#8A9A8C]">
        PROXIMITY WIFI · Proximity Marketing & Local Commerce Network
      </footer>
    </main>
  );
}

