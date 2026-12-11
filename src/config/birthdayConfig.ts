export type MemoryFrameStyle = 'polaroid' | 'floral' | 'heart' | 'scrapbook';

export interface MemoryItem {
  id: string;
  imageUrl: string; // Kosongkan ('') untuk slot upload foto pengguna, atau isi path gambar lokal mis. '/photos/kenangan-1.jpg'
  caption: string;
  dateLabel: string;
  frameStyle: MemoryFrameStyle;
  accentColor: string;
}

export interface HeartCollageSlot {
  id: string;
  imageUrl: string; // Kosongkan ('') untuk slot upload, atau isi path foto lokal
  label: string;
  tintHex: string;
}

export interface BirthdaySurpriseConfig {
  // 1. Nama Pasangan & Pengirim
  partnerName: string;
  senderName: string;

  // 2. PIN Tanggal Jadian (Format wajib 8 digit: DDMMYYYY)
  // Contoh: '14022024' untuk 14 Februari 2024
  relationshipPin: string;

  // 3. Musik Background (Bisa pakai link YouTube atau file MP3 lokal)
  music: {
    title: string;
    artist: string;
    youtubeUrl?: string;
    localMp3Path: string;
  };

  // 4. Teks Halaman Welcome
  welcome: {
    title: string;
    subtitle: string;
    smallNote: string;
    ctaText: string;
  };

  // 5. Teks Halaman PIN
  pinScreen: {
    title: string;
    prompt: string;
    instruction: string;
    ctaText: string;
    errorTitle: string;
    errorSubtitle: string;
  };

  // 6. Teks Halaman Celebration
  celebration: {
    title: string;
    subtitle: string;
    message: string;
    ctaText: string;
  };

  // 7. Foto-Foto Kenangan (Gallery & Heart Collage)
  memories: {
    heading: string;
    subheading: string;
    items: MemoryItem[];
    heartCollageCaption: string;
    heartCollagePhotos: HeartCollageSlot[];
  };

  // 8. Isi Surat Cinta Digital
  letter: {
    heading: string;
    envelopeLabel: string;
    content: string;
    ctaText: string;
  };

  // 9. Teks Halaman Penutup
  finalWish: {
    title: string;
    subtitle: string;
    closingQuote: string;
    replayText: string;
  };
}

/**
 * ============================================================================
 * KONFIGURASI KEJUTAN ULANG TAHUN (MUDAH DIEDIT)
 * Ubah nama pasangan, PIN tanggal jadian (DDMMYYYY), foto kenangan,
 * isi surat cinta, dan path MP3 lokal di bawah ini.
 * ============================================================================
 */
export const birthdayConfig: BirthdaySurpriseConfig = {
  partnerName: 'Sayang',
  senderName: 'Your Favorite Person',

  // Format DDMMYYYY (contoh default: 14022024 = 14 Februari 2024)
  relationshipPin: '03062026',

  music: {
    title: 'Our Birthday Melody',
    artist: 'For You ♡',
    // Tempel link YouTube / YouTube Music di sini (contoh: 'https://youtu.be/dQw4w9WgXcQ'),
    // atau kosongkan ('') jika ingin memakai localMp3Path
    youtubeUrl: '',
    localMp3Path: '/music/romantic-birthday.mp3',
  },

  welcome: {
    title: 'Hiii, Birthday Girl! 🎀',
    subtitle:
      'Hallo Mylope! Guek ada sesuatu yang spesial buat Sayang. hehe guek ada sedikit kejutan yang sudah guek siapkan untuk sayang.',
    smallNote: 'A little surprise, just for you ♡',
    ctaText: "Let's Start! 💗",
  },

  pinScreen: {
    title: 'Eitsss, sebelum masuk...',
    prompt:
      'Guek mau tes dulu nih, masih ingat nggak tanggal spesial kita? 🥺',
    instruction: 'Masukkan tanggal jadian kita yaa!',
    ctaText: 'Unlock My Surprise 💌',
    errorTitle: 'HAYO MASA SAYANG LUPA TANGGAL JADIAN KITA?! 😭💔',
    errorSubtitle: 'Coba ingat-ingat lagi dong sayangggkuuu!',
  },

  celebration: {
    title: '🎉 HAPPY BIRTHDAY, MY FAVORITE PERSON CINTAKU SAYANGKU 🎉',
    subtitle: 'Selamat bertambah usia, sayanggg! 💗',
    message:
      'Hari ini adalah hari yang spesial buat sayangg. Semoga semua hal baik selalu datang menghampiri sayang. Semoga setiap langkah dipenuhi kebahagiaan, kesehatan, kesuksesan, dan cinta.',
    ctaText: 'Open Your Birthday Gift 🎁',
  },

  memories: {
    heading: 'Our Little Memories 📸',
    subheading:
      'Setiap potret kecil kita yang tersimpan rapi penuh cinta.',
    // Letakkan file foto di folder public/photos/ lalu isi imageUrl, contoh: '/photos/foto-1.jpg'
    items: [
      {
        id: 'mem-1',
        imageUrl: 'https://res.cloudinary.com/juwn3hq7/image/upload/v1797002983/IMG-20261207-WA0096.jpg',
        caption: 'First time our smiles matched the whole sky ♡',
        dateLabel: 'Polaroid #01',
        frameStyle: 'polaroid',
        accentColor: '#F472B6',
      },
      {
        id: 'mem-2',
        imageUrl: 'https://res.cloudinary.com/juwn3hq7/image/upload/v1797002982/IMG-20261207-WA0063.jpg',
        caption: 'Silly little date that made my heart bloom 🌸',
        dateLabel: 'Floral Frame',
        frameStyle: 'floral',
        accentColor: '#EC4899',
      },
      {
        id: 'mem-3',
        imageUrl: 'https://res.cloudinary.com/juwn3hq7/image/upload/v1797002984/IMG-20261031-WA0043.jpg',
        caption: 'My favorite place will always be next to you',
        dateLabel: 'Heart Frame',
        frameStyle: 'heart',
        accentColor: '#FB7185',
      },
      {
        id: 'mem-4',
        imageUrl: 'https://res.cloudinary.com/juwn3hq7/image/upload/v1797002983/IMG-20261122-WA0033.jpg',
        caption: 'Every tiny moment with you feels like magic ✨',
        dateLabel: 'Scrapbook Note',
        frameStyle: 'scrapbook',
        accentColor: '#A78BFA',
      },
    ],
    heartCollageCaption:
      'Every picture has a story, and my favorite story is us.',
    // 14 slot foto yang tersusun membentuk simbol LOVE (❤️)
    heartCollagePhotos: [
      { id: 'hc-1', imageUrl: 'https://res.cloudinary.com/juwn3hq7/image/upload/v1797003118/fed71919-b857-4f10-a011-acb6741c99ea.jpg', label: '01', tintHex: '#FBCFE8' },
      { id: 'hc-2', imageUrl: 'https://res.cloudinary.com/juwn3hq7/image/upload/v1797003121/4-20260705-142020-qjwtai9kktdoqld0hOeF0jhJ_1.jpg', label: '02', tintHex: '#F9A8D4' },
      { id: 'hc-3', imageUrl: 'https://res.cloudinary.com/juwn3hq7/image/upload/v1797003114/4-20260802-152534-eczi9gjieramhcdk0H7m95KA_1.jpg', label: '03', tintHex: '#DDD6FE' },
      { id: 'hc-4', imageUrl: 'https://res.cloudinary.com/juwn3hq7/image/upload/v1797003113/4-20260705-151601-wi286jzasyq3kf3gAbWc8UGM.jpg', label: '04', tintHex: '#FDE68A' },
      { id: 'hc-5', imageUrl: 'https://res.cloudinary.com/juwn3hq7/image/upload/v1797003111/01674d56-5e71-4dd0-ac25-ebf2ce9ac838.jpg', label: '05', tintHex: '#FECDD3' },
      { id: 'hc-6', imageUrl: 'https://res.cloudinary.com/juwn3hq7/image/upload/v1797003029/4-20261004-152548-bdl6durbvgy3n4wbmTBE3ZTI.jpg', label: '06', tintHex: '#F9A8D4' },
      { id: 'hc-7', imageUrl: 'https://res.cloudinary.com/juwn3hq7/image/upload/v1797002986/IMG-20260826-WA0181.jpg', label: '07', tintHex: '#E9D5FF' },
      { id: 'hc-8', imageUrl: 'https://res.cloudinary.com/juwn3hq7/image/upload/v1797002985/IMG-20260904-WA0055.jpg', label: '08', tintHex: '#FDA4AF' },
      { id: 'hc-9', imageUrl: 'https://res.cloudinary.com/juwn3hq7/image/upload/v1797002985/IMG-20260817-WA0105.jpg', label: '09', tintHex: '#FBCFE8' },
      { id: 'hc-10', imageUrl: 'https://res.cloudinary.com/juwn3hq7/image/upload/v1797002984/IMG-20261018-WA0142.jpg', label: '10', tintHex: '#FDE68A' },
      { id: 'hc-11', imageUrl: 'https://res.cloudinary.com/juwn3hq7/image/upload/v1797002982/IMG-20261122-WA0050.jpg', label: '11', tintHex: '#F9A8D4' },
      { id: 'hc-12', imageUrl: 'https://res.cloudinary.com/juwn3hq7/image/upload/v1797004102/IMG-20260926-WA0002.jpg', label: '12', tintHex: '#DDD6FE' },
      { id: 'hc-13', imageUrl: 'https://res.cloudinary.com/juwn3hq7/image/upload/v1797004101/IMG-20260904-WA0035.jpg', label: '13', tintHex: '#FECDD3' },
      { id: 'hc-14', imageUrl: 'https://res.cloudinary.com/juwn3hq7/image/upload/v1797004101/IMG-20260915-WA0051.jpg', label: '14', tintHex: '#F472B6' },
    ],
  },

  letter: {
    heading: 'A Letter For You 💌',
    envelopeLabel: 'Tap amplop pink ini untuk membuka suratnya ♡',
    content: `Dear My Favorite Person, Hayatun Nufus🤍

Happy birthday, sayangggkuuu!

Terima kasih sudah hadir dan menjadi bagian dari cerita hidup guek. Guek mungkin nggak selalu bisa memberikan hal-hal yang sempurna, tapi guek selalu berharap bisa menjadi salah satu alasan sayang tersenyum setiap harinya.

Semoga di usia yang baru ini, semua impian sayangg satu per satu bisa terwujud. Jangan pernah berhenti menjadi diri sendiri, karena sayang sangat berharga. jaga Selalu kesehatannya dan selalu mencintai guek dalam keadaan apapun ya.

I love you, today, tomorrow, and always. ❤️`,
    ctaText: 'Lanjut ke Kejutan Terakhir 🌷',
  },

  finalWish: {
    title: 'Once Again, Happy Birthday, My Love! 💗',
    subtitle:
      'Semoga hari ini menjadi salah satu hari paling indah dalam hidup sayang. Terima kasih sudah menjadi bagian dari cerita kita.',
    closingQuote:
      'One more year older, one more year of making beautiful memories together.',
    replayText: 'Replay Our Little Surprise ♡',
  },
};
