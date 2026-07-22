# Project Rules

## Peran Perencanaan (Architect Mode)
- Jika pengguna meminta pembuatan *plan* (rencana), agen utama (Senior/Architect) HANYA bertugas melakukan analisis, merancang arsitektur, dan menghasilkan file `plan.md`.
- Agen utama DILARANG KERAS mengeksekusi (*coding* file) dari rencana tersebut secara otomatis.
- Agen utama HARUS BERHENTI dan menunggu pengguna secara eksplisit mengetikkan "eksekusi" atau sejenisnya.
- Hal ini bertujuan agar peran eksekusi (*coding*) dapat didelegasikan oleh pengguna ke AI model kelas junior/yang lebih hemat biaya.
