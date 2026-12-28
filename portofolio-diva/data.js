/* ===== DATA: ubah bagian ini saja ===== */
const FOTO="assets/foto-profil.jpg";
const FOTO_BADGE="assets/foto-badge.jpg";
const IDENTITAS=["Aku mahasiswa Ilmu Komputer.","Suka ngoding.","Senang mendesain.","Hobi mengedit video.","Dan masih terus belajar."];
const BIO=[["Pendidikan","Ilmu Komputer, Universitas Negeri Medan"],["Fokus","Software Development dan Web Development"],["Minat","Pemrograman, desain, video editing, dan teknologi"],["Cita-cita","UI/UX Designer, menyatukan sisi teknis dan kreatif"],["Motto","“Satu kegagalan akan membawa beribu keberhasilan.”"],["Hobi","Mendengarkan musik, jogging, membaca, menonton film thriller dan fantasi"],["Buku favorit","Filosofi Teras, Atomic Habits, The Let Them Theory, Sebuah Seni untuk Bersikap Bodo Amat, 48 Laws of Power"],["Film favorit","Alice in Borderland, Harry Potter"],["Makanan","Nasi goreng"],["Domisili","Medan, Indonesia"]];
const PROYEK=[
{judul:"Tiny Museum",warna:"color-mix(in srgb,#E5253A 22%,#111111)",kategori:"Galeri virtual 3D",deskripsi:"Museum mungil bertema Until the Next Chapter, bisa dilihat dari atas atau dijelajahi sambil berjalan.",gambar:"assets/museum-tur.jpg",tur:"assets/museum-tur.mp4",teknologi:"React, Three.js, Zustand, Tailwind CSS"},
{judul:"NARA Café",warna:"color-mix(in srgb,#F28CB8 20%,#111111)",kategori:"Website UMKM",deskripsi:"Website kafe dengan menu, cerita, galeri, dan kontak dalam tampilan yang hangat.",gambar:"assets/nara.jpg",panjang:"assets/nara-panjang.jpg",teknologi:"React, TypeScript, Framer Motion, Tailwind CSS"},
{judul:"Video Editing",kategori:"Video pertama",warna:"color-mix(in srgb,#E5253A 12%,#111111)",deskripsi:"Hasil penyuntingan videoku.",gambar:"assets/video-1.jpg",video:"assets/video-1.mp4"},
{judul:"Video Editing",kategori:"Video kedua",warna:"color-mix(in srgb,#F28CB8 12%,#111111)",deskripsi:"Hasil penyuntingan videoku.",gambar:"assets/video-2.jpg",video:"assets/video-2.mp4"}];
/* Contoh isi: {judul:"Nama resmi",penerbit:"...",tanggal:"...",kategori:"Kompetisi",gambar:"sertifikat/nama.jpg"}
   Kategori: Akademik, Kompetisi, Organisasi, Kursus, Pengembangan Profesional */
const SERTIFIKAT=[
{judul:"Peserta LKTIN UNIMED 2026",penerbit:"Universitas Negeri Medan",tanggal:"24 November 2026",kategori:"Kompetisi",gambar:"assets/sertifikat-lktin.jpg"},
{judul:"Anggota Bidang Publikasi, Dekorasi, dan Dokumentasi, PKKMB Matematika FMIPA UNIMED 2026",penerbit:"Himpunan Mahasiswa Jurusan Matematika",tanggal:"13 Agustus 2026",kategori:"Organisasi",gambar:"assets/sertifikat-pkkmb.jpg"},
{judul:"Financial Literacy and Soft Skill",penerbit:"DBS Foundation dan Plan Indonesia",tanggal:"25 November 2026",kategori:"Kursus",gambar:"assets/sertifikat-dbs.jpg"},
{judul:"Peserta Lomba GENEXFEST VOL. III",penerbit:"GenBI Sumatera Utara",tanggal:"1 Desember 2026",kategori:"Kompetisi",gambar:"assets/sertifikat-genexfest.jpg"}];
/* Urutkan dari yang paling lama. Isi tahun, contoh: "2023 - sekarang" */
const PENDIDIKAN=[
{jenjang:"Sekolah Dasar",nama:"SD Yayasan Amal Bakti",tahun:"",info:""},
{jenjang:"Sekolah Menengah Pertama",nama:"SMP Yayasan Amal Bakti",tahun:"",info:""},
{jenjang:"Sekolah Menengah Atas",nama:"SMA Negeri 1 Labuhan Deli",tahun:"",info:""},
{jenjang:"Perguruan Tinggi",nama:"Universitas Negeri Medan",tahun:"",info:"Program studi Ilmu Komputer."}];
const KEGIATAN=[
{jenis:"Kepanitiaan",nama:"Acara universitas",peran:"Panitia Acara",periode:"",kontribusi:"Membantu menyelenggarakan acara tingkat universitas."},
{jenis:"Kepanitiaan",nama:"Tim Kreatif",peran:"PDD",periode:"",kontribusi:"Menangani publikasi, dokumentasi, dan desain."},
{jenis:"Kegiatan kreatif",nama:"Konten acara dan proyek",peran:"Video Editor",periode:"",kontribusi:"Membuat dan menyunting konten visual."},
{jenis:"Kompetisi",nama:"Lomba puisi",peran:"Pemenang",periode:"",kontribusi:"Diakui atas karya tulis kreatif."},
{jenis:"Kegiatan menulis",nama:"Penulisan artikel",peran:"Penulis",periode:"",kontribusi:"Menulis artikel bertema akademik dan kreatif."},
{jenis:"Kegiatan akademik",nama:"Proyek kuliah",peran:"",periode:"",kontribusi:"Membangun dan mendokumentasikan proyek perangkat lunak serta riset."}];
const KEAHLIAN={"Teknis":["Java","Python","C++","JavaScript","HTML","CSS"],"Desain dan kreativitas":["Graphic Design","Video Editing","Content Creation"],"Komunikasi":["Penulisan artikel","Penulisan puisi"],"Kolaborasi":["Kepanitiaan acara","Kerja tim kreatif"],"Alat dan teknologi":["VS Code","Git / GitHub","Figma"],"Sedang dipelajari":["Data Structures & Algorithms","Web Development","Bahasa Inggris","Bahasa Jepang","Bahasa Korea","Bahasa Mandarin","Tagalog"]};
KEAHLIAN['Yang aku suka']=['Musik','Jogging','Membaca','Film thriller','Film fantasi','Nasi goreng'];
const SOSIAL=[["Email","mailto:divanadiagea@email.com"],["GitHub","https://github.com/dvageaa"],["Instagram","https://www.instagram.com/vageaa"],["LinkedIn",""]];
/* ===== akhir data ===== */
