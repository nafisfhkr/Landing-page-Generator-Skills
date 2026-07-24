# Panduan Design Advisor: Parsing Output ke Config.json

Dokumen ini menjelaskan cara mengekstrak dan memetakan output dari
`ui-ux-pro-max` search.py ke dalam field-field yang dibutuhkan `config.json`.

---

## Cara Memanggil Design Advisor

```powershell
python ".agents/skills/ui-ux-pro-max/scripts/search.py" "<query>" --design-system
```

**Format query yang benar:**
- Query harus menggambarkan jenis industri dan karakter brand dalam bahasa Inggris
- Contoh: `"local wellness spa calming"`, `"saas b2b enterprise productivity"`, `"umkm kuliner tradisional jawa"`
- Maksimal 4-6 kata untuk akurasi BM25 yang optimal

---

## Pemetaan Output ke config.json

Output `search.py` berformat teks. AI wajib mengekstrak nilai berikut dan memetakannya ke field config.json yang sesuai:

| Field di Output search.py | Field di config.json | Aturan Ekstraksi |
|---|---|---|
| `Primary: #XXXXXX (Nama)` | `theme.primary_color` | Ambil hex code saja, tanpa nama warna |
| `Secondary: #XXXXXX (Nama)` | `theme.secondary_color` | Ambil hex code saja. Jika tidak ada, derivasi dari primary |
| `TYPOGRAPHY: Font1 / Font2` | `theme.font_family` | Format: `"Font1, sans-serif"` atau `"Font1, serif"` sesuai jenis |
| `STYLE: Nama Style` | Internal context saja | Gunakan sebagai panduan `layout_variant` di seksi Hero dan PAS |
| `AVOID (Anti-patterns):` | Internal context saja | Simpan sebagai constraint yang diprioritaskan saat generate copywriting |
| `PATTERN: Nama Pattern` | Internal context saja | Gunakan sebagai panduan urutan penekanan konten |

---

## Aturan Override

1. **Jika Q7 (dari PDF) berisi HEX eksplisit:** Abaikan `theme.primary_color` dari Design Advisor. Gunakan Q7.
2. **Jika Q7 tidak ada:** Gunakan `theme.primary_color` dari Design Advisor tanpa modifikasi.
3. **Koreksi kontras tetap wajib** (dari `section-sop.md`) meskipun warna berasal dari Design Advisor.

---

## Contoh Nyata

**Input query:**
```powershell
python ".agents/skills/ui-ux-pro-max/scripts/search.py" "spa wellness lokal" --design-system
```

**Output search.py (sebagian):**
```text
Primary: #E8B4B8 (Soft Pink)
Secondary: #A8D5BA (Sage Green)
TYPOGRAPHY: Cormorant Garamond / Montserrat
STYLE: Soft UI Evolution
AVOID: Bright neon colors + Harsh animations + Dark mode
```

**Hasil mapping ke config.json:**
```json
"theme": {
  "primary_color": "#E8B4B8",
  "secondary_color": "#A8D5BA",
  "font_family": "Cormorant Garamond, serif"
}
```

---

## Fallback Jika search.py Gagal

Jika script gagal dijalankan (Python tidak tersedia, file tidak ditemukan, dll):
1. Log error secara silent (jangan tampilkan ke user kecuali diminta)
2. Lanjutkan workflow menggunakan sumber Prioritas 3: AI generate warna harmonis mandiri
3. Ikuti aturan di `section-sop.md` bagian "AI-Generated Colors"
