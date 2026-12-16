/*
 * JUDUL: src/components/pages/VoucherForm.tsx merender formulir pemesanan Voucher Kopi Mas Bimo (pilihan nominal, bentuk voucher, nama penerima, dan pesan ucapan) lengkap dengan pratinjau kartu dan pembukaan WhatsApp.
 * BOLEH DIUBAH: Placeholder contoh ucapan atau susunan kolom pratinjau kartu voucher.
 * JANGAN DIHAPUS: Pembacaan voucherAmounts dari src/data/voucher.ts, validasi nama penerima, dan pemanggilan buildWhatsAppUrl serta formatRupiah (berpengaruh ke src/app/voucher/page.tsx).
 * BERPENGARUH KE: Interaksi pemesanan kartu hadiah pada halaman /voucher.
 */

"use client";

import { useMemo, useState, type FormEvent } from "react";
import { voucherAmounts } from "@/data/voucher";
import { buildWhatsAppUrl, formatRupiah } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

type VoucherDeliveryFormat = "Kartu Cetak (Amplop Bata)" | "Kode Digital WhatsApp";

const deliveryFormats: VoucherDeliveryFormat[] = [
  "Kartu Cetak (Amplop Bata)",
  "Kode Digital WhatsApp",
];

export function VoucherForm() {
  const [selectedAmount, setSelectedAmount] = useState<number>(
    voucherAmounts[1]?.value ?? 250000
  );
  const [deliveryFormat, setDeliveryFormat] = useState<VoucherDeliveryFormat>(
    "Kartu Cetak (Amplop Bata)"
  );
  const [recipientName, setRecipientName] = useState("");
  const [senderName, setSenderName] = useState("");
  const [greetingMessage, setGreetingMessage] = useState("");
  const [errorText, setErrorText] = useState("");
  const [lastWhatsAppHref, setLastWhatsAppHref] = useState<string | null>(null);

  const selectedAmountMeta = useMemo(
    () =>
      voucherAmounts.find((item) => item.value === selectedAmount) ??
      voucherAmounts[0],
    [selectedAmount]
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (recipientName.trim().length < 2) {
      setErrorText(
        "Masukkan nama penerima voucher terlebih dahulu (minimal dua huruf)."
      );
      setLastWhatsAppHref(null);
      return;
    }

    setErrorText("");

    const messageLines = [
      "Halo Kopi Mas Bimo, saya ingin memesan Voucher Kopi Mas Bimo:",
      `Nominal: ${formatRupiah(selectedAmount)}`,
      `Bentuk Voucher: ${deliveryFormat}`,
      `Nama Penerima: ${recipientName.trim()}`,
      senderName.trim() ? `Dari: ${senderName.trim()}` : null,
      greetingMessage.trim()
        ? `Pesan Ucapan: ${greetingMessage.trim()}`
        : null,
      "Mohon info cara pembayaran dan pengambilan atau pengiriman kode voucher.",
    ].filter(Boolean);

    const whatsappHref = buildWhatsAppUrl(messageLines.join("\n"));
    setLastWhatsAppHref(whatsappHref);
    window.open(whatsappHref, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
      {/* Kolom kiri: formulir pilihan nominal dan penerima */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-6 rounded-sharp border border-line bg-paper p-6 sm:p-8 lg:col-span-7"
      >
        {/* Pilihan nominal voucher */}
        <div>
          <p
            id="label-nominal-voucher"
            className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-charcoal"
          >
            Pilih Nominal Voucher
          </p>
          <div
            role="radiogroup"
            aria-labelledby="label-nominal-voucher"
            className="mt-3 grid gap-3 sm:grid-cols-3"
          >
            {voucherAmounts.map((option) => {
              const isSelected = selectedAmount === option.value;

              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => {
                    setSelectedAmount(option.value);
                    setLastWhatsAppHref(null);
                  }}
                  className={`min-h-[52px] rounded-sharp border px-3 py-3 text-center font-serif text-base transition-colors duration-[220ms] ${
                    isSelected
                      ? "border-espresso bg-espresso text-mustard"
                      : "border-line bg-mist text-charcoal hover:border-espresso/50 hover:bg-paper"
                  }`}
                >
                  {formatRupiah(option.value)}
                </button>
              );
            })}
          </div>
          {selectedAmountMeta && (
            <p className="mt-2.5 font-sans text-xs leading-[1.6] text-stone">
              {selectedAmountMeta.note}
            </p>
          )}
        </div>

        {/* Pilihan bentuk voucher */}
        <div>
          <p
            id="label-format-voucher"
            className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-charcoal"
          >
            Bentuk Voucher
          </p>
          <div
            role="radiogroup"
            aria-labelledby="label-format-voucher"
            className="mt-3 grid gap-2.5 sm:grid-cols-2"
          >
            {deliveryFormats.map((formatOption) => {
              const isSelected = deliveryFormat === formatOption;

              return (
                <button
                  key={formatOption}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => {
                    setDeliveryFormat(formatOption);
                    setLastWhatsAppHref(null);
                  }}
                  className={`min-h-[46px] rounded-sharp border px-4 py-2.5 text-left font-sans text-xs font-medium transition-colors duration-[220ms] ${
                    isSelected
                      ? "border-espresso bg-espresso text-paper"
                      : "border-line bg-paper text-charcoal hover:border-espresso/50 hover:bg-mist"
                  }`}
                >
                  {formatOption}
                </button>
              );
            })}
          </div>
        </div>

        {/* Nama penerima dan pengirim */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="voucher-penerima"
              className="block font-sans text-xs font-medium uppercase tracking-[0.14em] text-charcoal"
            >
              Nama Penerima
            </label>
            <input
              id="voucher-penerima"
              type="text"
              value={recipientName}
              onChange={(event) => {
                setRecipientName(event.target.value);
                if (errorText) setErrorText("");
                setLastWhatsAppHref(null);
              }}
              placeholder="Contoh: Mbak Dini"
              className="mt-2 min-h-[46px] w-full rounded-sharp border border-line bg-mist px-4 py-2.5 font-sans text-sm text-charcoal placeholder:text-stone/70 focus:border-espresso focus:bg-paper"
            />
          </div>

          <div>
            <label
              htmlFor="voucher-pengirim"
              className="block font-sans text-xs font-medium uppercase tracking-[0.14em] text-charcoal"
            >
              Nama Pengirim (Opsional)
            </label>
            <input
              id="voucher-pengirim"
              type="text"
              value={senderName}
              onChange={(event) => {
                setSenderName(event.target.value);
                setLastWhatsAppHref(null);
              }}
              placeholder="Contoh: Tim Lantai 3"
              className="mt-2 min-h-[46px] w-full rounded-sharp border border-line bg-mist px-4 py-2.5 font-sans text-sm text-charcoal placeholder:text-stone/70 focus:border-espresso focus:bg-paper"
            />
          </div>
        </div>

        {/* Pesan ucapan */}
        <div>
          <label
            htmlFor="voucher-pesan"
            className="block font-sans text-xs font-medium uppercase tracking-[0.14em] text-charcoal"
          >
            Pesan Ucapan (Opsional)
          </label>
          <textarea
            id="voucher-pesan"
            rows={3}
            maxLength={160}
            value={greetingMessage}
            onChange={(event) => {
              setGreetingMessage(event.target.value);
              setLastWhatsAppHref(null);
            }}
            placeholder="Contoh: Selamat ulang tahun, semoga stok kopi pagi bulan ini aman."
            className="mt-2 w-full rounded-sharp border border-line bg-mist px-4 py-3 font-sans text-sm text-charcoal placeholder:text-stone/70 focus:border-espresso focus:bg-paper"
          />
        </div>

        {errorText && (
          <p role="alert" className="font-sans text-xs font-semibold text-brick">
            {errorText}
          </p>
        )}

        {lastWhatsAppHref && (
          <div
            role="status"
            className="rounded-sharp border border-line bg-mist px-4 py-3 font-sans text-xs leading-[1.6] text-charcoal"
          >
            <p>
              Jendela WhatsApp telah dibuka dengan rincian voucher siap kirim.
            </p>
            <a
              href={lastWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block font-semibold text-brick underline underline-offset-4 hover:text-espresso"
            >
              Klik di sini jika WhatsApp belum terbuka otomatis
            </a>
          </div>
        )}

        <Button type="submit" variant="espresso" className="w-full sm:w-auto">
          Pesan Voucher via WhatsApp
        </Button>
      </form>

      {/* Kolom kanan: pratinjau visual kartu voucher */}
      <aside className="lg:col-span-5">
        <div className="rounded-sharp border border-line bg-mist p-5 sm:p-6">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-stone">
            Pratinjau Kartu Voucher
          </p>

          <div className="mt-4 overflow-hidden rounded-crisp border border-charcoal/20 bg-paper shadow-md">
            <div className="flex items-center justify-between bg-mustard px-5 py-4">
              <Logo variant="dark" className="w-[126px]" />
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal">
                Kartu Hadiah
              </span>
            </div>

            <div className="p-5 sm:p-6">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-stone">
                Nominal Tukar
              </p>
              <p className="mt-1 font-serif text-3xl text-espresso">
                {formatRupiah(selectedAmount)}
              </p>

              <dl className="mt-5 space-y-2.5 border-t border-line pt-4 font-sans text-xs">
                <div className="flex justify-between gap-3">
                  <dt className="text-stone">Untuk</dt>
                  <dd className="text-right font-semibold text-charcoal">
                    {recipientName.trim() || "Nama Penerima"}
                  </dd>
                </div>
                {senderName.trim() && (
                  <div className="flex justify-between gap-3">
                    <dt className="text-stone">Dari</dt>
                    <dd className="text-right font-medium text-charcoal">
                      {senderName.trim()}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between gap-3">
                  <dt className="text-stone">Bentuk</dt>
                  <dd className="text-right text-charcoal">{deliveryFormat}</dd>
                </div>
              </dl>

              {greetingMessage.trim() && (
                <p className="mt-4 rounded-sharp bg-mist p-3 font-sans text-xs leading-[1.6] text-charcoal">
                  &ldquo;{greetingMessage.trim()}&rdquo;
                </p>
              )}

              <p className="mt-4 border-t border-line pt-3 font-sans text-[11px] text-stone">
                Berlaku di outlet Tebet, Cipete, dan Bintaro selama 6 bulan.
              </p>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}