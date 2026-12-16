/*
 * JUDUL: src/components/pages/ContactForm.tsx merender formulir Pertanyaan Umum Kopi Mas Bimo yang menyusun pesan rapi dan membuka WhatsApp tanpa menyimpan data di server.
 * BOLEH DIUBAH: Pilihan outlet tujuan atau contoh teks pertanyaan.
 * JANGAN DIHAPUS: Validasi kolom wajib (nama dan pesan) serta pemanggilan buildWhatsAppUrl (berpengaruh ke src/app/kontak/page.tsx).
 * BERPENGARUH KE: Formulir kontak pada halaman /kontak.
 */

"use client";

import { useState, type FormEvent } from "react";
import { outletsData } from "@/data/outlets";
import { buildWhatsAppUrl } from "@/lib/format";
import { Button } from "@/components/ui/Button";

export function ContactForm() {
  const [name, setName] = useState("");
  const [targetOutlet, setTargetOutlet] = useState("Umum (Semua Outlet)");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errorText, setErrorText] = useState("");
  const [lastWhatsAppHref, setLastWhatsAppHref] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (name.trim().length < 2) {
      setErrorText("Masukkan nama Anda terlebih dahulu.");
      setLastWhatsAppHref(null);
      return;
    }

    if (message.trim().length < 5) {
      setErrorText("Tuliskan pertanyaan atau masukan Anda untuk tim kami.");
      setLastWhatsAppHref(null);
      return;
    }

    setErrorText("");

    const messageLines = [
      "Halo Kopi Mas Bimo,",
      `Nama: ${name.trim()}`,
      `Tujuan: ${targetOutlet}`,
      subject.trim() ? `Topik: ${subject.trim()}` : null,
      `Pesan: ${message.trim()}`,
    ].filter(Boolean);

    const whatsappHref = buildWhatsAppUrl(messageLines.join("\n"));
    setLastWhatsAppHref(whatsappHref);
    window.open(whatsappHref, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-sharp border border-line bg-paper p-6 sm:p-8"
    >
      <div>
        <h2 className="font-serif text-2xl text-charcoal">
          Kirim Pesan ke WhatsApp Kedai
        </h2>
        <p className="mt-2 font-sans text-sm leading-[1.65] text-stone">
          Ada pertanyaan soal menu harian, barang tertinggal di meja, atau saran untuk kedai? Tulis di bawah ini untuk langsung membuka percakapan terisi di WhatsApp.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="kontak-nama"
            className="block font-sans text-xs font-medium uppercase tracking-[0.14em] text-charcoal"
          >
            Nama Anda
          </label>
          <input
            id="kontak-nama"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (errorText) setErrorText("");
              setLastWhatsAppHref(null);
            }}
            placeholder="Contoh: Nadia Kusuma"
            className="mt-2 min-h-[46px] w-full rounded-sharp border border-line bg-mist px-4 py-2.5 font-sans text-sm text-charcoal placeholder:text-stone/70 focus:border-espresso focus:bg-paper"
          />
        </div>

        <div>
          <label
            htmlFor="kontak-outlet"
            className="block font-sans text-xs font-medium uppercase tracking-[0.14em] text-charcoal"
          >
            Outlet Tujuan
          </label>
          <select
            id="kontak-outlet"
            value={targetOutlet}
            onChange={(event) => {
              setTargetOutlet(event.target.value);
              setLastWhatsAppHref(null);
            }}
            className="mt-2 min-h-[46px] w-full rounded-sharp border border-line bg-mist px-4 py-2.5 font-sans text-sm text-charcoal focus:border-espresso focus:bg-paper"
          >
            <option value="Umum (Semua Outlet)">Umum (Semua Outlet)</option>
            {outletsData.map((outlet) => (
              <option key={outlet.slug} value={outlet.name}>
                {outlet.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="kontak-topik"
          className="block font-sans text-xs font-medium uppercase tracking-[0.14em] text-charcoal"
        >
          Topik Pertanyaan (Opsional)
        </label>
        <input
          id="kontak-topik"
          type="text"
          value={subject}
          onChange={(event) => {
            setSubject(event.target.value);
            setLastWhatsAppHref(null);
          }}
          placeholder="Contoh: Stok biji Blend Mpok Siti di Cipete"
          className="mt-2 min-h-[46px] w-full rounded-sharp border border-line bg-mist px-4 py-2.5 font-sans text-sm text-charcoal placeholder:text-stone/70 focus:border-espresso focus:bg-paper"
        />
      </div>

      <div>
        <label
          htmlFor="kontak-pesan"
          className="block font-sans text-xs font-medium uppercase tracking-[0.14em] text-charcoal"
        >
          Pesan Anda
        </label>
        <textarea
          id="kontak-pesan"
          rows={4}
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
            if (errorText) setErrorText("");
            setLastWhatsAppHref(null);
          }}
          placeholder="Tulis pertanyaan atau pesan singkat Anda di sini."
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
            Jendela WhatsApp telah dibuka. Data formulir tidak disimpan di situs ini.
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
        Kirim Pertanyaan via WhatsApp
      </Button>
    </form>
  );
}