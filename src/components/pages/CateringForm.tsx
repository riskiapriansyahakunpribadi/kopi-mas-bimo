/*
 * JUDUL: src/components/pages/CateringForm.tsx merender formulir lengkap pengajuan Katering dan Acara Kopi Mas Bimo yang memvalidasi data wajib lalu membuka WhatsApp dengan rincian acara terisi rapi.
 * BOLEH DIUBAH: Daftar pilihan jenis acara atau placeholder kolom catatan.
 * JANGAN DIHAPUS: Validasi kolom wajib (nama, tanggal, jumlah tamu) dan pemanggilan buildWhatsAppUrl (berpengaruh ke src/app/katering-acara/page.tsx).
 * BERPENGARUH KE: Formulir pemesanan katering kopi keliling pada halaman /katering-acara.
 */

"use client";

import { useState, type FormEvent } from "react";
import { cateringPackages } from "@/data/voucher";
import { buildWhatsAppUrl } from "@/lib/format";
import { Button } from "@/components/ui/Button";

const eventTypes = [
  "Rapat Kantor atau Lokakarya",
  "Pernikahan atau Lamaran",
  "Syukuran atau Arisan Keluarga",
  "Acara Komunitas",
  "Jenis Acara Lainnya",
];

export function CateringForm() {
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [eventType, setEventType] = useState(eventTypes[0]);
  const [packageChoice, setPackageChoice] = useState(
    cateringPackages[0]?.name ?? "Kopi Galon dan Kotak Kudapan"
  );
  const [eventLocation, setEventLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [errorText, setErrorText] = useState("");
  const [lastWhatsAppHref, setLastWhatsAppHref] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (name.trim().length < 2) {
      setErrorText("Masukkan nama penanggung jawab acara terlebih dahulu.");
      setLastWhatsAppHref(null);
      return;
    }

    if (!eventDate) {
      setErrorText("Pilih rencana tanggal acara Anda.");
      setLastWhatsAppHref(null);
      return;
    }

    const parsedGuests = Number(guestCount);
    if (!guestCount || Number.isNaN(parsedGuests) || parsedGuests < 10) {
      setErrorText(
        "Masukkan perkiraan jumlah tamu minimal 10 orang untuk pemesanan katering."
      );
      setLastWhatsAppHref(null);
      return;
    }

    setErrorText("");

    const messageLines = [
      "Halo Kopi Mas Bimo, saya ingin menanyakan penawaran Katering dan Acara:",
      `Nama: ${name.trim()}`,
      organization.trim()
        ? `Perusahaan atau Komunitas: ${organization.trim()}`
        : null,
      `Tanggal Acara: ${eventDate}`,
      `Perkiraan Jumlah Tamu: ${parsedGuests} orang`,
      `Jenis Acara: ${eventType}`,
      `Paket yang Diminati: ${packageChoice}`,
      eventLocation.trim() ? `Lokasi Acara: ${eventLocation.trim()}` : null,
      notes.trim() ? `Catatan Tambahan: ${notes.trim()}` : null,
    ].filter(Boolean);

    const whatsappHref = buildWhatsAppUrl(messageLines.join("\n"));
    setLastWhatsAppHref(whatsappHref);
    window.open(whatsappHref, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto max-w-3xl space-y-6 rounded-sharp border border-line bg-paper p-6 sm:p-9"
    >
      <div className="border-b border-line pb-5">
        <h2 className="font-serif text-2xl text-charcoal">
          Formulir Permintaan Katering dan Acara
        </h2>
        <p className="mt-2 font-sans text-sm leading-[1.65] text-stone">
          Lengkapi rincian acara di bawah ini. Tim dapur kami (Nanda dan rekan) akan membalas estimasi biaya serta pilihan menu lewat WhatsApp.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="katering-nama"
            className="block font-sans text-xs font-medium uppercase tracking-[0.14em] text-charcoal"
          >
            Nama Lengkap
          </label>
          <input
            id="katering-nama"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (errorText) setErrorText("");
              setLastWhatsAppHref(null);
            }}
            placeholder="Contoh: Raka Pratama"
            className="mt-2 min-h-[46px] w-full rounded-sharp border border-line bg-mist px-4 py-2.5 font-sans text-sm text-charcoal placeholder:text-stone/70 focus:border-espresso focus:bg-paper"
          />
        </div>

        <div>
          <label
            htmlFor="katering-instansi"
            className="block font-sans text-xs font-medium uppercase tracking-[0.14em] text-charcoal"
          >
            Perusahaan atau Komunitas (Opsional)
          </label>
          <input
            id="katering-instansi"
            type="text"
            value={organization}
            onChange={(event) => {
              setOrganization(event.target.value);
              setLastWhatsAppHref(null);
            }}
            placeholder="Contoh: Studio Arsitektur Kemang"
            className="mt-2 min-h-[46px] w-full rounded-sharp border border-line bg-mist px-4 py-2.5 font-sans text-sm text-charcoal placeholder:text-stone/70 focus:border-espresso focus:bg-paper"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="katering-tanggal"
            className="block font-sans text-xs font-medium uppercase tracking-[0.14em] text-charcoal"
          >
            Tanggal Acara
          </label>
          <input
            id="katering-tanggal"
            type="date"
            value={eventDate}
            onChange={(event) => {
              setEventDate(event.target.value);
              if (errorText) setErrorText("");
              setLastWhatsAppHref(null);
            }}
            className="mt-2 min-h-[46px] w-full rounded-sharp border border-line bg-mist px-4 py-2.5 font-sans text-sm text-charcoal focus:border-espresso focus:bg-paper"
          />
        </div>

        <div>
          <label
            htmlFor="katering-tamu"
            className="block font-sans text-xs font-medium uppercase tracking-[0.14em] text-charcoal"
          >
            Perkiraan Jumlah Tamu
          </label>
          <input
            id="katering-tamu"
            type="number"
            min={10}
            max={2000}
            value={guestCount}
            onChange={(event) => {
              setGuestCount(event.target.value);
              if (errorText) setErrorText("");
              setLastWhatsAppHref(null);
            }}
            placeholder="Contoh: 80"
            className="mt-2 min-h-[46px] w-full rounded-sharp border border-line bg-mist px-4 py-2.5 font-sans text-sm text-charcoal placeholder:text-stone/70 focus:border-espresso focus:bg-paper"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="katering-jenis"
            className="block font-sans text-xs font-medium uppercase tracking-[0.14em] text-charcoal"
          >
            Jenis Acara
          </label>
          <select
            id="katering-jenis"
            value={eventType}
            onChange={(event) => {
              setEventType(event.target.value);
              setLastWhatsAppHref(null);
            }}
            className="mt-2 min-h-[46px] w-full rounded-sharp border border-line bg-mist px-4 py-2.5 font-sans text-sm text-charcoal focus:border-espresso focus:bg-paper"
          >
            {eventTypes.map((typeOption) => (
              <option key={typeOption} value={typeOption}>
                {typeOption}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="katering-paket"
            className="block font-sans text-xs font-medium uppercase tracking-[0.14em] text-charcoal"
          >
            Pilihan Paket
          </label>
          <select
            id="katering-paket"
            value={packageChoice}
            onChange={(event) => {
              setPackageChoice(event.target.value);
              setLastWhatsAppHref(null);
            }}
            className="mt-2 min-h-[46px] w-full rounded-sharp border border-line bg-mist px-4 py-2.5 font-sans text-sm text-charcoal focus:border-espresso focus:bg-paper"
          >
            {cateringPackages.map((pkg) => (
              <option key={pkg.name} value={pkg.name}>
                {pkg.name} ({pkg.capacity})
              </option>
            ))}
            <option value="Masih ingin diskusi pilihan paket">
              Masih ingin diskusi pilihan paket
            </option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="katering-lokasi"
          className="block font-sans text-xs font-medium uppercase tracking-[0.14em] text-charcoal"
        >
          Area atau Lokasi Acara (Opsional)
        </label>
        <input
          id="katering-lokasi"
          type="text"
          value={eventLocation}
          onChange={(event) => {
            setEventLocation(event.target.value);
            setLastWhatsAppHref(null);
          }}
          placeholder="Contoh: Kebayoran Baru, Jakarta Selatan"
          className="mt-2 min-h-[46px] w-full rounded-sharp border border-line bg-mist px-4 py-2.5 font-sans text-sm text-charcoal placeholder:text-stone/70 focus:border-espresso focus:bg-paper"
        />
      </div>

      <div>
        <label
          htmlFor="katering-catatan"
          className="block font-sans text-xs font-medium uppercase tracking-[0.14em] text-charcoal"
        >
          Catatan Tambahan (Opsional)
        </label>
        <textarea
          id="katering-catatan"
          rows={4}
          value={notes}
          onChange={(event) => {
            setNotes(event.target.value);
            setLastWhatsAppHref(null);
          }}
          placeholder="Contoh: Butuh pilihan susu oat untuk 15 tamu, jam mulai bar kopi pukul 08.30 WIB."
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
            Jendela WhatsApp telah dibuka dengan formulir acara yang terisi rapi.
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
        Kirim Permintaan Katering via WhatsApp
      </Button>
    </form>
  );
}