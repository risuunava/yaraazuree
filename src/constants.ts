import type { Project, Writing } from './types';

export const OWNER = {
  name: "Yaraazuree",
  role: {
    en: "Write to immortalize feelings",
    id: "Menulis untuk mengabadikan rasa"
  },
  bio: {
    en: "A writer weaving words between raindrops and lines of poetry. Writing and selling books that celebrate human solitude, sharing stories with those who need a companion in silence.",
    id: "Seorang penulis yang gemar merangkai kata dan mengabadikan makna di dalamnya. Di antara luasnya lautan dan sunyinya malam, ia menemukan inspirasi untuk menulis kisah-kisah yang lahir dari kenangan, harapan, dan perasaan yang sederhana. Baginya, setiap aksara adalah ombak yang akan terus berlayar melintasi waktu, membawa cerita agar tetap hidup dan abadi, bahkan ketika waktu berusaha merenggutnya."
  },
  email: "rayaazzahravandelew@gmail.com",
  instagram: "https://www.instagram.com/yaraazuree?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
  shop: "https://s.shopee.co.id/6fdpVHYejS",
};

export const projects: Project[] = [
  {
    id: 1,
    title: {
      id: "Perjalanan Menulis",
      en: "Writing Journey"
    },
    description: {
      id: "Sejak kecil, Yaraazuree gemar membaca buku, terutama novel, dan perlahan tumbuh dengan satu cita-cita sederhana: menulis sebuah cerita miliknya sendiri.",
      en: "Since childhood, Yaraazuree loved reading books, especially novels, and slowly grew up with one simple dream: to write a story of her own."
    },
    longDescription: {
      id: "Sejak kecil, Yaraazuree gemar membaca buku, terutama novel, dan perlahan tumbuh dengan satu cita-cita sederhana: menulis sebuah cerita miliknya sendiri. Tahun 2020 menjadi awal ia benar-benar memasuki dunia kepenulisan. Dari sekadar membaca, ia mulai merangkai kata, menulis puisi dan cerpen yang lahir dari rasa dan pikiran yang ia simpan. Perlahan, karyanya mulai menemukan ruang, terbit dalam berbagai buku antologi puisi dan cerpen. Pada tahun 2025, ia melangkah lebih jauh dengan menerbitkan dua novel serta satu buku kumpulan puisi solonya. Hingga kini, ia masih terus menulis, menuangkan segala rasa dalam setiap baris kata, baik di halaman buku maupun di ruang kecil bernama Instagram. Karena baginya, menulis bukan sekadar proses, melainkan cara untuk tetap hidup dalam kata.",
      en: "Since childhood, Yaraazuree has loved reading books, especially novels, and slowly grew up with one simple dream: to write her own story. 2020 marked the beginning of her true entry into the world of writing. From simply reading, she began to string words together, writing poetry and short stories born from the feelings and thoughts she harbored. Slowly, her work began to find a place, published in various poetry and short story anthologies. In 2025, she took it a step further by publishing two novels and a solo collection of poetry. To this day, she continues to write, pouring all her feelings into every line, both on the pages of books and in a small space called Instagram. Because for her, writing is not just a process, but a way to keep words alive."
    },
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800", // Gambar estetis kertas/menulis
    technologies: ["Journey", "Penyuntingan Teks", "Penerbitan Mandiri", "Puisi"],
    link: "https://www.instagram.com/yaraazuree?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
  },
];

export const writings: Writing[] = [
  {
    id: 1,
    title: {
      id: "Aku Masih Menghitung Hari Tanpamu",
      en: "A Brief Note on Waiting for the Rain to Stop at an Old Cafe"
    },
    excerpt: {
      id: "Buku kumpulan puisi yang memuat untaian perasaan, kerinduan, dan proses menerima kehilangan melalui aksara yang puitis.",
      en: "A melancholic prose about time moving slowly, a cooling cup of coffee, and memories that refuse to fade."
    },
    content: {
      id: "Di bagian bumi mana kamu berada? Jujur, aku selalu mencari sosokmu dalam diam. Tapi, mengapa diriku tak pernah lagi menemukan dirimu?",
      en: "The glass window in this cafe always has its own way of painting sadness. The afternoon raindrops fell like lines of poetry written in a hurry by the sky. You didn't come, and I wasn't really waiting. On the table, a piece of tissue paper was filled with pen strokes whose ink had begun to blur, spelling out a name that slowly became unfamiliar..."
    },
    date: "2026-04-10",
    readTime: "4 min",
    link: "https://s.shopee.co.id/6fdpVHYejS",
  },
    {
    id: 2,
    title: {
      id: "Sedalam Lautan",
      en: "Deep as the Ocean"
    },
    excerpt: {
      id: "Novel yang mengangkat kisah tentang cinta, persahabatan, kehilangan, dan kenangan yang tetap hidup layaknya luasnya lautan.",
      en: "A novel that tells the story of love, friendship, loss, and memories that remain as alive as the vastness of the ocean."
    },
    content: {
      id: "Rasanya kala aku menyelami lautan ini, aku seperti pulang padamu. Sungguh, aku ingin pulang padamu. Pujangga kasihku. Tapi kemana aku harus pulang, jika rumahku telah menemukan tempat berpulangnya? Kemana aku harus melangkah untuk menemukan sosokmu?",
      en: "It feels like when I dive into this ocean, I'm coming home to you. Truly, I want to come home to you. My beloved poet. But where should I go home, if my home has found its place of return? Where should I go to find your figure?"
    },
    date: "2026-04-10",
    readTime: "4 min",
    link: "#",
  },
      {
    id: 3,
    title: {
      id: "28 Jalan Menuju Pulang",
      en: "28 Ways to Go Home"
    },
    excerpt: {
      id: "Novel yang mengisahkan perjalanan menemukan makna rumah, penerimaan, dan harapan di tengah berbagai persimpangan kehidupan.",
      en: "A novel that tells the story of a journey to find the meaning of home, acceptance, and hope amidst various crossroads in life."
    },
    content: {
      id: "Hidup adalah bagian singkat dari perjalanan menuju pulang. Di dalamnya pasti menyimpan banyak ujian juga keberkahan. Kita sebagai manusia hendaknya mempersiapkan diri sejak sekarang.",
      en: "Life is a short journey home. It certainly holds many trials and blessings. We as humans should prepare ourselves now."
    },
    date: "2026-04-10",
    readTime: "4 min",
    link: "#",
  },
];