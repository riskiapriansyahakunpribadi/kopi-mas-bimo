/*
 * JUDUL: src/components/ui/BrickMotif.tsx merender pemisah bagian horizontal tipis bermotif susunan bata merah kecil.
 * BOLEH DIUBAH: Jarak vertikal margin atas dan bawah pemisah bagian.
 * JANGAN DIHAPUS: Ekspor BrickMotif karena dipakai sebagai pemisah antarseksi pada beranda dan halaman dalam (berpengaruh ke halaman Tahap 5 hingga Tahap 9).
 * BERPENGARUH KE: Konsistensi motif bata merah sebagai pemisah visual di dalam kolom putih.
 */

interface BrickMotifProps {
  className?: string;
}

export function BrickMotif({ className = "" }: BrickMotifProps) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-4 ${className}`}
    >
      <span className="h-[1px] flex-1 bg-line" />
      <svg
        viewBox="0 0 46 14"
        width="46"
        height="14"
        fill="none"
        className="shrink-0"
      >
        <rect x="0" y="0" width="21" height="5.5" rx="0.5" fill="#B5524A" />
        <rect x="25" y="0" width="21" height="5.5" rx="0.5" fill="#9C4640" />
        <rect x="12" y="8" width="22" height="5.5" rx="0.5" fill="#B5524A" />
      </svg>
      <span className="h-[1px] flex-1 bg-line" />
    </div>
  );
}