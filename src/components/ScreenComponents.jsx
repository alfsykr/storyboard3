import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, Heart, Eye, Coins, TrendingUp, Smile, User, Phone, ChevronDown
} from 'lucide-react';
import confetti from 'canvas-confetti';

const Instagram = ({ size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const Facebook = ({ size = 16, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

// Import Assets
import coverIllustration from '../assets/cover_illustration.webp';
import atriAvatar from '../assets/atri_avatar.webp';
import buAyuAvatar from '../assets/bu_ayu_avatar.webp';
import singkongRebusImg from '../assets/singkong_rebus.webp';
import browniesSingkongImg from '../assets/brownies_singkong.webp';
import donatSingkongImg from '../assets/donat_singkong.webp';
import boluSingkongImg from '../assets/bolu_singkong.webp';
import cheeseCassavaImg from '../assets/cheese_cassava.webp';
import boluKukusImg from '../assets/bolu_kukus.webp';
import nuggetSingkongImg from '../assets/nugget_singkong.webp';
import comicPanel1 from '../assets/comic_panel_1.webp';
import comicPanel2 from '../assets/comic_panel_2.webp';
import rawCassavaImg from '../assets/raw_cassava.webp';
import purplePotatoImg from '../assets/purple_potato.webp';
import cornFlourImg from '../assets/corn_flour.webp';
import browniesFoodImg from '../assets/brownies_ubi.webp';
import bakpaoFoodImg from '../assets/bakpao_ubi.webp';
import cookiesFoodImg from '../assets/cookies_jagung.webp';

// Import small SVGs
import { CheckmarkIcon } from './SVGAssets';

const playConfetti = () => {
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.7 }
  });
};

/* ========================================================
   SCREEN 1: COVER
   ======================================================== */
export const ScreenCover = ({ onNext }) => {
  return (
    <div className="py-4 animate-pop-in">
      <div className="layout-split">
        {/* Left Side: Cover Illustration */}
        <div className="flex-center w-100">
          <img 
            src={coverIllustration} 
            alt="Modifikasi Resep Makanan" 
            className="img-cover-size"
          />
        </div>

        {/* Right Side: Title and Details */}
        <div className="flex-column">
          <div>
            <div className="text-left mb-2" style={{ fontSize: '0.75rem', fontWeight: 900, color: 'gray', letterSpacing: '1px' }}>
              PENDIDIKAN KESETARAAN PAKET C
            </div>
            <h1 className="text-left text-[#F2722E]" style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: '8px' }}>
              Modifikasi Resep Makanan
            </h1>
            <p className="text-left text-gray-600 font-medium italic mb-6" style={{ fontSize: '1rem' }}>
              "Dari Singkong Menjadi Kue Modern Bernilai Jual"
            </p>
          </div>

          <div className="meta-details-card text-left">
            <div className="mb-2 flex-row-center font-black text-[#F2722E]" style={{ fontSize: '0.8rem' }}>
              <span>🍳</span> MODUL PEMBELAJARAN
            </div>
            <div className="border-t border-gray-200 pt-2 space-y-1.5 font-bold text-[#4B2A14]" style={{ fontSize: '0.85rem', lineHeight: '1.5' }}>
              <p>Mata Pelajaran: <span className="font-normal text-gray-600">Keterampilan Pilihan Tata Boga</span></p>
              <p>Unit: <span className="font-normal text-gray-600">Olahan Pangan Lokal</span></p>
              <p>Sub Unit: <span className="font-normal text-gray-600">Modifikasi Resep Singkong</span></p>
            </div>
          </div>

          <button 
            onClick={onNext}
            className="btn-action-orange py-3"
            style={{ maxWidth: '320px' }}
          >
            ▶ Mulai Belajar
          </button>
          
          <p className="text-left italic text-gray-400 mt-4" style={{ fontSize: '10px' }}>
            *Setiap gambar dan ilustrasi dalam aplikasi ini dibuat menggunakan teknologi Kecerdasan Buatan (Generative AI).
          </p>
        </div>
      </div>
    </div>
  );
};

/* ========================================================
   SCREEN 2: SAPAAN (GREETING)
   ======================================================== */
export const ScreenSapaan = () => {
  return (
    <div className="py-4 animate-pop-in">
      <h2 className="text-center mb-6 text-[#4B2A14] font-black" style={{ fontSize: '1.5rem' }}>
        Halaman 1: Sapaan Awal
      </h2>
      
      <div className="layout-split">
        {/* Left: Bu Ayu Avatar */}
        <div className="flex-center w-100">
          <img 
            src={buAyuAvatar} 
            alt="Bu Ayu" 
            className="img-medium-square"
          />
        </div>

        {/* Right: Greetings */}
        <div className="flex-column">
          <div className="speech-bubble-side text-left">
            <span className="text-xs font-black text-[#F2722E] block mb-1">BU AYU</span>
            <p className="font-bold text-sm leading-relaxed">
              "Assalamu'alaikum Warahmatullahi Wabarakatuh. Halo Warga Belajar Paket C! Siap menjadi inovator kuliner hari ini?"
            </p>
          </div>

          <div className="narrative-box-below text-left">
            <p className="mb-3">
              Hari ini kita akan belajar bagaimana bahan pangan sederhana seperti <strong>singkong</strong> dapat diubah menjadi produk kuliner modern yang lebih menarik dan memiliki nilai ekonomi yang tinggi.
            </p>
            <p>
              Mari belajar menjadi pribadi yang kreatif, inovatif, dan siap menjadi wirausaha tangguh untuk memajukan potensi pangan lokal!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ========================================================
   SCREEN 3: TUJUAN PEMBELAJARAN
   ======================================================== */
export const ScreenTujuan = () => {
  const objectives = [
    "Menjelaskan pengertian modifikasi resep.",
    "Mengidentifikasi bentuk modifikasi resep.",
    "Memanfaatkan bahan lokal menjadi makanan modern.",
    "Menghitung peluang usaha hasil modifikasi resep.",
    "Mendesain produk makanan yang memiliki nilai jual."
  ];

  return (
    <div className="py-4 animate-pop-in">
      <h2 className="text-center mb-6 text-[#4B2A14] font-black" style={{ fontSize: '1.5rem' }}>
        Halaman 2: Tujuan Pembelajaran
      </h2>

      <div className="layout-split">
        {/* Left: Atri Avatar */}
        <div className="flex-center w-100">
          <img 
            src={atriAvatar} 
            alt="Atri" 
            className="img-medium-square"
          />
        </div>

        {/* Right: Objectives checklist */}
        <div className="flex-column">
          <div className="speech-bubble-side text-left">
            <span className="text-xs font-black text-[#7C3AED] block mb-1">ATRI</span>
            <p className="font-bold text-sm leading-relaxed">
              "Yuk kita cermati dulu apa saja target yang ingin kita capai di pembelajaran ini agar kita terarah!"
            </p>
          </div>

          <div className="narrative-box-below bg-white text-left">
            <h3 className="mb-3 font-black text-[#F2722E] uppercase" style={{ fontSize: '0.8rem', letterSpacing: '0.5px' }}>
              Target Kompetensi Warga Belajar:
            </h3>
            <ul className="flex-column text-sm" style={{ gap: '10px' }}>
              {objectives.map((obj, i) => (
                <li key={i} className="flex-row-center text-left" style={{ alignItems: 'flex-start', gap: '8px' }}>
                  <span className="text-[#4ADE80] font-black">✔</span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ========================================================
   SCREEN 4: PERTANYAAN PEMANTIK
   ======================================================== */
export const ScreenPemantik = ({ savedOpinion, onSaveOpinion }) => {
  const [opinion, setOpinion] = useState(savedOpinion || "");
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(!!savedOpinion);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (opinion.trim()) {
      onSaveOpinion(opinion);
      setSubmitted(true);
      playConfetti();
    }
  };

  return (
    <div className="py-4 max-w-5xl mx-auto animate-pop-in">
      {/* Top Banner introducing discussion */}
      <div className="flex-row-center mb-6 max-w-4xl mx-auto text-left" style={{ gap: '16px' }}>
        <div className="avatar-box-lg flex-shrink-0">
          <img src={buAyuAvatar} alt="Bu Ayu" className="w-100 h-100" style={{ objectFit: 'cover' }} />
        </div>
        <div>
          <h2 className="text-left text-[#A34E17] font-black" style={{ fontSize: '1.5rem', marginBottom: '2px' }}>Ayo Berdiskusi!</h2>
          <p className="text-left text-sm font-bold text-gray-600">
            Sebelum kita mulai memasak, yuk kita pikirkan sejenak tentang potensi Singkong.
          </p>
        </div>
      </div>

      <div className="grid-layout-12 max-w-4xl mx-auto">
        {/* Food grid (4 items - Left) */}
        <div className="col-7">
          <div className="grid-2x2">
            <div className="food-card">
              <div className="food-card-img-wrapper" style={{ height: '180px' }}>
                <img src={singkongRebusImg} alt="Singkong Rebus" className="food-card-img" />
              </div>
              <div className="food-card-label py-2">Singkong Rebus</div>
            </div>

            <div className="food-card">
              <div className="food-card-img-wrapper" style={{ height: '180px' }}>
                <img src={browniesSingkongImg} alt="Brownies Singkong" className="food-card-img" />
              </div>
              <div className="food-card-label py-2">Brownies Singkong</div>
            </div>

            <div className="food-card">
              <div className="food-card-img-wrapper" style={{ height: '180px' }}>
                <img src={donatSingkongImg} alt="Donat Singkong" className="food-card-img" />
              </div>
              <div className="food-card-label py-2">Donat Singkong</div>
            </div>

            <div className="food-card">
              <div className="food-card-img-wrapper" style={{ height: '180px' }}>
                <img src={boluSingkongImg} alt="Bolu Singkong" className="food-card-img" />
              </div>
              <div className="food-card-label py-2">Bolu Singkong</div>
            </div>
          </div>
        </div>

        {/* Questions and feedback box (Right) */}
        <div className="col-5 flex-column" style={{ justifyContent: 'space-between' }}>
          <div className="discussion-box bg-white p-6 flex-grow-1 flex-column" style={{ justifyContent: 'space-between' }}>
            <div>
              <h3 className="text-left font-extrabold text-[#A34E17] text-lg mb-4 pb-2 border-b-2 border-dashed border-amber-300">
                Pertanyaan Pemantik
              </h3>
              
              <div className="space-y-4 text-left font-bold text-[#4B2A14]" style={{ fontSize: '0.85rem', lineHeight: '1.4' }}>
                <div className="flex-row-center" style={{ alignItems: 'flex-start', gap: '8px' }}>
                  <span className="text-[#F2722E] text-base">🍴</span>
                  <p>Apakah singkong hanya bisa direbus atau digoreng?</p>
                </div>
                <div className="flex-row-center" style={{ alignItems: 'flex-start', gap: '8px' }}>
                  <span className="text-emerald-600 text-base">🧁</span>
                  <p>Bisakah singkong menjadi kue modern?</p>
                </div>
                <div className="flex-row-center" style={{ alignItems: 'flex-start', gap: '8px' }}>
                  <span className="text-amber-500 text-base">📒</span>
                  <p>Mengapa produk dari singkong bisa dijual lebih mahal?</p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              {!showForm && !submitted ? (
                <button 
                  onClick={() => setShowForm(true)}
                  className="btn-action-orange py-2"
                  style={{ fontSize: '0.9rem' }}
                >
                  💡 Saya Punya Pendapat
                </button>
              ) : (
                <div className="pt-2">
                  {!submitted ? (
                    <form onSubmit={handleSubmit} className="flex-column" style={{ gap: '8px' }}>
                      <textarea 
                        value={opinion}
                        onChange={(e) => setOpinion(e.target.value)}
                        placeholder="Tuliskan pendapatmu di sini..."
                        className="form-textarea w-100 text-xs font-bold"
                        rows="3"
                        required
                      />
                      <button 
                        type="submit" 
                        className="btn-action-orange py-2 text-xs"
                      >
                        Kirim Pendapat
                      </button>
                    </form>
                  ) : (
                    <div className="bg-[#ECFDF5] border-2 border-[#4ADE80] rounded-xl p-3 text-xs text-left">
                      <p className="font-semibold text-emerald-800 italic mb-2">
                        "{opinion}"
                      </p>
                      <div className="flex-space-between font-bold text-emerald-700">
                        <span>✓ Pendapat disimpan!</span>
                        <button 
                          onClick={() => setSubmitted(false)}
                          className="underline hover:text-emerald-950"
                          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                        >
                          Ubah
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Speech bubble at the bottom right */}
          <div className="flex-row-center mt-2" style={{ justifyContent: 'flex-end', gap: '12px' }}>
            <div className="avatar-box-md shadow-sm">
              <img src={atriAvatar} alt="Atri" className="w-100 h-100" style={{ objectFit: 'cover' }} />
            </div>
            <div className="speech-bubble-side text-left flex-grow-1" style={{ fontSize: '0.8rem', maxWidth: '240px', padding: '12px' }}>
              "Aku jadi penasaran, apa ya rahasianya singkong bisa naik kelas?" — Atri
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ========================================================
   SCREEN 5: CERITA PART 1
   ======================================================== */
export const ScreenCeritaSatu = () => {
  return (
    <div className="py-4 animate-pop-in">
      <h2 className="text-center mb-6 text-[#4B2A14] font-black" style={{ fontSize: '1.5rem' }}>
        Halaman 3: Cerita Awal
      </h2>

      <div className="layout-split">
        {/* Left: Comic Panel Image */}
        <div className="flex-center w-100">
          <img 
            src={comicPanel1} 
            alt="Atri membantu Ibu di dapur" 
            className="img-medium-square"
          />
        </div>

        {/* Right: Narrative & Dialog */}
        <div className="flex-column">
          <div className="speech-bubble-side text-left">
            <span className="text-xs font-black text-gray-500 block mb-1">IBU ATRI</span>
            <p className="font-bold text-sm leading-relaxed italic">
              "Singkong kita banyak sekali, Atri. Kalau hanya direbus, paling hanya dimakan keluarga. Bosan juga..."
            </p>
          </div>

          <div className="narrative-box-below bg-white text-left">
            <h3 className="mb-2 font-black text-[#F2722E] uppercase" style={{ fontSize: '0.8rem' }}>Atri Membantu Ibu</h3>
            <p className="text-sm">
              Suatu sore sepulang belajar di SPNF SKB Kota Bukittinggi, Atri membantu ibunya mengupas singkong melimpah hasil panen.
            </p>
            <p className="text-sm mt-2 font-semibold">
              Melihat tumpukan itu, Atri mulai berpikir kreatif: <em>"Apakah singkong ini bisa diolah jadi makanan modern yang lebih bernilai?"</em>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ========================================================
   SCREEN 6: LANJUTAN CERITA
   ======================================================== */
export const ScreenCeritaDua = () => {
  return (
    <div className="py-4 animate-pop-in">
      <h2 className="text-center mb-6 text-[#4B2A14] font-black" style={{ fontSize: '1.5rem' }}>
        Halaman 4: Lanjutan Cerita
      </h2>

      <div className="layout-split">
        {/* Left: Comic Panel Image 2 */}
        <div className="flex-center w-100">
          <img 
            src={comicPanel2} 
            alt="Atri bertanya di kelas" 
            className="img-medium-square"
          />
        </div>

        {/* Right: Narrative & Dialog */}
        <div className="flex-column">
          <div className="speech-bubble-side text-left">
            <span className="text-xs font-black text-[#7C3AED] block mb-1">ATRI BERTANYA</span>
            <p className="font-bold text-sm leading-relaxed">
              "Bu Ayu, apakah singkong bisa dijadikan kue modern yang memiliki nilai jual tinggi?"
            </p>
          </div>

          <div className="narrative-box-below bg-white text-left">
            <h3 className="mb-2 font-black text-[#F2722E] uppercase" style={{ fontSize: '0.8rem' }}>Tata Boga Paket C</h3>
            <p className="text-sm">
              Keesokan harinya, Bu Ayu menjelaskan materi tentang <strong>Modifikasi Resep</strong> di kelas Keterampilan Pilihan.
            </p>
            <p className="text-sm mt-2 font-semibold">
              Atri yang teringat singkong melimpah di rumahnya langsung mengacungkan jari untuk mencari solusi wirausaha.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ========================================================
   SCREEN 7: KONFLIK
   ======================================================== */
export const ScreenKonflik = () => {
  const problems = [
    { title: "Harga Murah", desc: "Sering dianggap sebagai makanan 'kelas bawah' sehingga harganya sangat rendah." },
    { title: "Cepat Rusak", desc: "Hanya bertahan 2-3 hari setelah dicabut jika tidak segera diolah dengan benar." },
    { title: "Untung Kecil", desc: "Tanpa pengolahan modern, margin keuntungan jualan singkong mentah sangat tipis." },
    { title: "Kurang Minat", desc: "Generasi muda seringkali enggan mengonsumsi singkong olahan tradisional." }
  ];

  return (
    <div className="py-4 max-w-4xl mx-auto animate-pop-in">
      {/* Title block */}
      <div className="flex-space-between border-b-2 border-gray-200 pb-4 mb-6 text-left">
        <div>
          <h2 className="text-xl md:text-2xl text-[#C2410C] font-black">
            Aduhh, Kenapa Singkong Sering <span className="text-red-600 underline">Disepelekan?</span>
          </h2>
          <p className="text-xs font-bold text-gray-500 mt-1">
            Banyak orang ragu untuk mengolah singkong karena beberapa hambatan klasik ini...
          </p>
        </div>
        <div className="avatar-box-md flex-shrink-0">
          <img src={buAyuAvatar} alt="Bu Ayu" className="w-100 h-100" style={{ objectFit: 'cover' }} />
        </div>
      </div>

      {/* 4 Problem cards */}
      <div className="grid-4-cols mb-6">
        {problems.map((prob, idx) => (
          <div key={idx} className="problem-card p-3">
            <div className="flex-center text-red-600 rounded-full border-2 border-[#4B2A14] font-black text-xs mb-2" style={{ width: '28px', height: '28px', backgroundColor: '#FEE2E2' }}>
              X
            </div>
            <h3 className="font-extrabold text-xs text-[#4B2A14] mb-1">{prob.title}</h3>
            <p className="text-[10px] font-bold text-gray-500 leading-normal">{prob.desc}</p>
          </div>
        ))}
      </div>

      {/* Down arrows */}
      <div className="flex-center my-2 text-[#4B2A14] opacity-55">
        <ChevronDown size={28} className="animate-bounce" />
      </div>

      {/* Yellow solution banner */}
      <div className="solusi-yellow-banner p-4 md:p-5 my-4">
        <h3 className="font-black text-sm md:text-base text-[#4B2A14] uppercase tracking-wide mb-1 text-left">
          TAPI JANGAN KHAWATIR! Inilah <span className="underline">Solusi Lezat</span> Kita
        </h3>
        <p className="font-bold text-xs text-[#4B2A14] leading-relaxed text-left">
          Kita bisa mengubah singkong menjadi berbagai produk bernilai tinggi yang disukai semua orang!
        </p>
      </div>

      {/* Bottom speech bubble */}
      <div className="avatar-speech-container mt-6">
        <div className="character-avatar-box">
          <img src={atriAvatar} alt="Atri" className="character-avatar-img" />
        </div>
        <div className="speech-bubble-text text-left text-xs">
          "Wah, Menarik Banget! Atri jadi semangat nih mau coba bikin Brownies Singkong untuk dijual di sekolah!"
        </div>
      </div>
    </div>
  );
};

/* ========================================================
   SCREEN 8: SOLUSI
   ======================================================== */
export const ScreenSolusi = () => {
  const products = [
    { name: "Brownies Singkong", img: browniesSingkongImg },
    { name: "Donat Singkong", img: donatSingkongImg },
    { name: "Cake Singkong", img: boluSingkongImg },
    { name: "Cheese Cassava", img: cheeseCassavaImg },
    { name: "Bolu Kukus", img: boluKukusImg },
    { name: "Nugget Singkong", img: nuggetSingkongImg }
  ];

  const goals = [
    "Meningkatkan nilai jual produk lokal di pasaran",
    "Meningkatkan kualitas rasa & umur simpan produk",
    "Menambah daya tarik produk agar modern",
    "Membuka peluang wirausaha baru bagi warga belajar"
  ];

  return (
    <div className="py-4 max-w-4xl mx-auto animate-pop-in">
      <h2 className="text-xl md:text-2xl text-center mb-6 text-[#4B2A14] font-black">
        🧁 Menu Inovasi Olahan Singkong
      </h2>

      <div className="grid-6-cols mb-6">
        {products.map((prod, idx) => (
          <div key={idx} className="food-card">
            <div className="food-card-img-wrapper" style={{ height: '110px' }}>
              <img src={prod.img} alt={prod.name} className="food-card-img" />
            </div>
            <div className="food-card-label text-[10px] font-black p-1.5">{prod.name}</div>
          </div>
        ))}
      </div>

      <div className="discussion-box bg-white p-4 max-w-2xl mx-auto text-xs text-left">
        <h3 className="font-extrabold text-sm text-[#7C3AED] mb-3 border-b border-dashed border-gray-200 pb-1.5">
          🎯 Target & Tujuan Modifikasi Resep:
        </h3>
        <ul className="grid-2x2" style={{ gap: '8px' }}>
          {goals.map((g, idx) => (
            <li key={idx} className="flex-row-center font-bold text-gray-700" style={{ gap: '6px' }}>
              <span className="text-[#4ADE80] font-black">✓</span>
              <span>{g}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

/* ========================================================
   SCREEN 9: MATERI
   ======================================================== */
export const ScreenMateri = () => {
  const points = [
    { title: "Memperbaiki Cita Rasa", desc: "Menyesuaikan rasa agar lebih lezat, gurih, manis, atau bervariasi mengikuti selera pasar modern.", icon: <Heart size={18} className="text-rose-500" />, color: "#FFE4E6" },
    { title: "Memperbaiki Tampilan", desc: "Mendesain bentuk dan warna kue agar lebih menarik, menggunakan topping premium dan kemasan modern.", icon: <Eye size={18} className="text-indigo-500" />, color: "#E0E7FF" },
    { title: "Meningkatkan Gizi", desc: "Menambah gizi dengan mengkombinasikan bahan pangan bernilai protein tinggi seperti keju, telur, atau kelapa.", icon: <Smile size={18} className="text-emerald-500" />, color: "#D1FAE5" },
    { title: "Mengurangi Biaya", desc: "Mencari opsi pengganti bahan yang mahal dengan bahan lokal yang melimpah dan murah tanpa merusak rasa.", icon: <Coins size={18} className="text-amber-500" />, color: "#FEF3C7" },
    { title: "Meningkatkan Ekonomi", desc: "Mendongkrak daya saing jual produk sehingga keuntungan wirausaha yang didapatkan semakin optimal.", icon: <TrendingUp size={18} className="text-violet-500" />, color: "#F3E8FF" }
  ];

  const [activePoint, setActivePoint] = useState(0);

  return (
    <div className="py-4 max-w-4xl mx-auto animate-pop-in">
      <h2 className="text-xl md:text-2xl text-center mb-6 text-[#4B2A14] font-black">
        📖 Apa itu Modifikasi Resep?
      </h2>
      
      <div className="grid-layout-12 max-w-3xl mx-auto">
        {/* Left selector */}
        <div className="col-5 flex-column" style={{ gap: '10px' }}>
          {points.map((pt, idx) => (
            <button
              key={idx}
              onClick={() => setActivePoint(idx)}
              className={`clean-border-sm p-2.5 text-left font-bold text-xs flex-row-center transition-all ${
                activePoint === idx 
                  ? 'bg-orange-100 border-[#F2722E] ring-2 ring-[#F2722E]' 
                  : 'bg-white hover:bg-orange-50'
              }`}
              style={{ gap: '10px' }}
            >
              <span className="p-1 rounded flex-shrink-0" style={{ backgroundColor: pt.color }}>{pt.icon}</span>
              <span>{pt.title}</span>
            </button>
          ))}
        </div>

        {/* Right description */}
        <div className="col-7 flex">
          <div className="discussion-box bg-white p-5 w-100 flex-column" style={{ justifyContent: 'space-between' }}>
            <div className="text-left">
              <h3 className="font-extrabold text-[#F2722E] text-base mb-2 flex-row-center" style={{ gap: '6px' }}>
                {points[activePoint].icon}
                {points[activePoint].title}
              </h3>
              <p className="font-bold text-gray-700 leading-relaxed text-xs">
                {points[activePoint].desc}
              </p>
            </div>
            
            <div className="mt-4 pt-2.5 border-t border-dashed border-gray-200 text-left text-[10px] font-semibold text-gray-400">
              Modifikasi dilakukan tanpa menghilangkan ciri khas resep aslinya.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ========================================================
   SCREEN 10: AKTIVITAS
   ======================================================== */
export const ScreenAktivitas = ({ savedRecipe, onSaveRecipe }) => {
  const [recipeName, setRecipeName] = useState(savedRecipe?.name || "");
  const [selectedIngredients, setSelectedIngredients] = useState(savedRecipe?.ingredients || []);
  const [modSteps, setModSteps] = useState(savedRecipe?.steps || "");
  const [targetBuyer, setTargetBuyer] = useState(savedRecipe?.target || "Umum");
  const [sellingPrice, setSellingPrice] = useState(savedRecipe?.price || "");
  const [submitted, setSubmitted] = useState(!!savedRecipe);

  const availableIngredients = ["Singkong", "Kelapa", "Gula Aren", "Keju"];

  const handleToggleIngredient = (name) => {
    if (selectedIngredients.includes(name)) {
      setSelectedIngredients(prev => prev.filter(item => item !== name));
    } else {
      setSelectedIngredients(prev => [...prev, name]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!recipeName || selectedIngredients.length === 0 || !modSteps || !sellingPrice) {
      alert("Harap lengkapi semua kolom resep tantangan!");
      return;
    }
    onSaveRecipe({
      name: recipeName,
      ingredients: selectedIngredients,
      steps: modSteps,
      target: targetBuyer,
      price: sellingPrice
    });
    setSubmitted(true);
    playConfetti();
  };

  return (
    <div className="py-4 max-w-4xl mx-auto animate-pop-in">
      <h2 className="text-xl md:text-2xl text-center mb-6 text-[#4B2A14] font-black">
        ⚡ Tantangan Kreatif Atri
      </h2>

      {/* Narrative Prompt Card */}
      <div className="discussion-box bg-white p-5 mb-6 text-left font-bold max-w-3xl mx-auto" style={{ borderLeft: '6px solid var(--color-primary)' }}>
        <p className="mb-2 text-[#F2722E]" style={{ fontSize: '1rem', fontWeight: 900 }}>✍️ LEMBAR AKTIVITAS BELAJAR</p>
        <p className="mb-2"><strong>Bayangkan kamu adalah Atri.</strong></p>
        <p className="mb-2">Di rumah tersedia bahan pangan lokal:</p>
        <ul className="mb-3" style={{ paddingLeft: '20px', listStyleType: 'disc' }}>
          <li>Singkong</li>
          <li>Kelapa</li>
          <li>Gula Aren</li>
          <li>Keju</li>
        </ul>
        <p className="text-gray-600"><strong>Tugasmu:</strong> Rancang produk baru dari bahan tersebut dengan mengisi formulir di bawah ini!</p>
      </div>

      {!submitted ? (
        <form onSubmit={handleSubmit} className="discussion-box bg-white grid-2x2 max-w-3xl mx-auto p-5">
          <div className="space-y-3">
            <div className="form-group">
              <label className="font-extrabold text-[#4B2A14] text-xs text-left mb-1">1. Nama Produk Baru</label>
              <input 
                type="text" 
                value={recipeName}
                onChange={(e) => setRecipeName(e.target.value)}
                placeholder="Contoh: Brownies Kelapa Gula Aren"
                className="form-input text-xs font-bold"
                required
              />
            </div>

            <div className="form-group">
              <label className="font-extrabold text-[#4B2A14] text-xs text-left mb-1">2. Pilih Bahan Baku</label>
              <div className="ingredients-selector-container">
                {availableIngredients.map((name) => {
                  const isSelected = selectedIngredients.includes(name);
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => handleToggleIngredient(name)}
                      className={`ingredient-btn-pill ${isSelected ? 'selected' : ''}`}
                    >
                      {name} {isSelected ? '✓' : '+'}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="form-group">
              <label className="font-extrabold text-[#4B2A14] text-xs text-left mb-1">3. Target Konsumen</label>
              <select 
                value={targetBuyer}
                onChange={(e) => setTargetBuyer(e.target.value)}
                className="form-select text-xs font-bold"
              >
                <option value="Anak Sekolah & Remaja">Anak Sekolah & Remaja</option>
                <option value="Wisatawan & Umum">Wisatawan & Umum</option>
                <option value="Pecinta Kuliner Sehat">Pecinta Kuliner Sehat</option>
              </select>
            </div>
          </div>

          <div className="space-y-3" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div className="form-group">
                <label className="font-extrabold text-[#4B2A14] text-xs text-left mb-1">4. Tulis Cara Modifikasimu</label>
                <textarea 
                  value={modSteps}
                  onChange={(e) => setModSteps(e.target.value)}
                  placeholder="Contoh: Singkong diparut, dicampur gula aren cair..."
                  className="form-textarea text-xs font-bold"
                  rows="3"
                  required
                />
              </div>

              <div className="form-group" style={{ marginBottom: '12px' }}>
                <label className="font-extrabold text-[#4B2A14] text-xs text-left mb-1">5. Rencana Harga Jual (Rp)</label>
                <input 
                  type="number" 
                  value={sellingPrice}
                  onChange={(e) => setSellingPrice(e.target.value)}
                  placeholder="Contoh: 12000"
                  className="form-input text-xs font-bold"
                  required
                />
              </div>
            </div>

            <div className="pt-2">
              <button 
                type="submit" 
                className="btn-action-orange py-2.5 text-xs w-100 flex-row-center" 
                style={{ justifyContent: 'center', gap: '6px', cursor: 'pointer', height: 'auto', border: '3px solid var(--color-text)', boxShadow: '3px 3px 0px var(--color-text)' }}
              >
                <span style={{ fontSize: '1rem' }}>🔍</span>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', lineHeight: '1.1' }}>
                  <span className="font-black" style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Kumpulkan</span>
                  <span className="font-black" style={{ fontSize: '13px' }}>Resep</span>
                </div>
              </button>
            </div>
          </div>
        </form>
      ) : (
        <div className="discussion-box bg-white max-w-sm mx-auto text-center p-5">
          <div className="w-12 h-12 bg-green-100 text-green-700 rounded-full flex-center border-2 border-green-500 mx-auto mb-3 font-black">
            ✓
          </div>
          <h3 className="font-extrabold text-lg text-green-700 mb-1">Resep Terkirim</h3>
          <p className="text-[10px] font-bold text-gray-500 mb-4">Bu Ayu menyukai proposal ide modifikasimu!</p>

          <div className="clean-border bg-[#FCFBF7] p-3 text-left mb-4 text-xs font-bold">
            <p className="mb-0.5"><strong>Nama Produk:</strong> {recipeName}</p>
            <p className="mb-0.5"><strong>Bahan:</strong> {selectedIngredients.join(", ")}</p>
            <p className="mb-0.5"><strong>Cara Modifikasi:</strong> {modSteps}</p>
            <p className="mb-0.5"><strong>Target Pembeli:</strong> {targetBuyer}</p>
            <p className="mb-2"><strong>Harga Jual:</strong> Rp {Number(sellingPrice).toLocaleString('id-ID')}</p>
          </div>

          <button 
            type="button" 
            onClick={() => setSubmitted(false)}
            className="btn-nav-prev text-[10px] px-2 py-0.5"
          >
            Ubah Resep
          </button>
        </div>
      )}
    </div>
  );
};

/* ========================================================
   SCREEN 11: KUIS
   ======================================================== */
export const ScreenKuis = ({ savedScore, onSaveScore }) => {
  const questions = [
    {
      q: "Mengapa singkong cocok dijadikan pengganti tepung terigu dalam brownies?",
      options: [
        { label: "A. Karena warnanya sama putihnya", isCorrect: false },
        { label: "B. Memiliki tekstur pati yang bisa memberikan kelembapan", isCorrect: true },
        { label: "C. Karena singkong lebih mahal dari terigu", isCorrect: false }
      ]
    },
    {
      q: "Tujuan utama memodifikasi resep olahan makanan lokal adalah....",
      options: [
        { label: "A. Mengurangi cita rasa asli bahan pangan", isCorrect: false },
        { label: "B. Menambah jumlah sisa limbah dapur", isCorrect: false },
        { label: "C. Meningkatkan kualitas, mutu, dan nilai jual produk", isCorrect: true }
      ]
    },
    {
      q: "Bahan pangan lokal yang paling tepat digunakan sebagai pengganti tepung terigu dalam brownies modifikasi adalah....",
      options: [
        { label: "A. Garam dapur halus", isCorrect: false },
        { label: "B. Tepung Singkong / Mocal", isCorrect: true },
        { label: "C. Air mineral bersih", isCorrect: false }
      ]
    }
  ];

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [tempScore, setTempScore] = useState(0);
  const [showResult, setShowResult] = useState(savedScore !== null);
  const [finalScore, setFinalScore] = useState(savedScore || 0);

  const handleAnswerClick = (optIdx, isCorrect) => {
    if (isAnswered) return;
    setSelectedOpt(optIdx);
    setIsAnswered(true);

    if (isCorrect) {
      setTempScore(prev => prev + 1);
      playConfetti();
    }
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      const calculated = Math.round((tempScore / questions.length) * 100);
      setFinalScore(calculated);
      onSaveScore(calculated);
      setShowResult(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setTempScore(0);
    setShowResult(false);
    onSaveScore(null);
  };

  return (
    <div className="py-4 max-w-4xl mx-auto animate-pop-in">
      <div className="quiz-header-banner max-w-2xl mx-auto" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div className="bg-[#FFFEEF]" style={{ width: '48px', height: '48px', borderRadius: '50%', border: '2.5px solid var(--color-text)', overflow: 'hidden', flexShrink: 0 }}>
          <img src={buAyuAvatar} alt="Bu Ayu" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div className="text-left">
          <h2 className="text-sm font-black text-[#4B2A14] mb-0.5">Ayo Uji Pemahamanmu!</h2>
          <p className="text-[10px] font-bold text-gray-500 leading-snug">
            Bu Ayu ingin tahu seberapa jauh kamu mengenal bahan lokal kita. Tenang saja, salah itu wajar!
          </p>
        </div>
      </div>

      {/* Quiz Progress Bar */}
      {!showResult && (
        <div className="max-w-2xl mx-auto mt-4 px-1">
          <div className="w-full bg-[#EEDCC6]" style={{ height: '8px', borderRadius: '4px', border: '1.5px solid var(--color-text)', overflow: 'hidden' }}>
            <div 
              className="h-full bg-[#EA580C]" 
              style={{ 
                width: `${(currentIdx / questions.length) * 100}%`,
                transition: 'width 0.3s ease'
              }}
            />
          </div>
          <div className="flex-space-between mt-1 text-[9px] font-bold text-gray-500">
            <span>Soal {currentIdx + 1} dari {questions.length}</span>
            <span>{Math.round((currentIdx / questions.length) * 100)}% Selesai</span>
          </div>
        </div>
      )}

      {!showResult ? (
        <div className="quiz-question-box max-w-2xl mx-auto p-5 mt-4">
          <h3 className="font-extrabold text-xs md:text-sm text-[#4B2A14] mb-4">
            {currentIdx + 1}. {questions[currentIdx].q}
          </h3>

          <div className="flex-column" style={{ gap: '10px' }}>
            {questions[currentIdx].options.map((opt, oIdx) => {
              const isSelected = selectedOpt === oIdx;
              
              let bgStyle = 'transparent';
              let borderStyle = '1.5px solid transparent';
              let colorStyle = '#4B2A14';
              
              if (isAnswered) {
                if (opt.isCorrect) {
                  bgStyle = '#DEF7EC';
                  borderStyle = '1.5px solid #31C48D';
                  colorStyle = '#03543F';
                } else if (isSelected) {
                  bgStyle = '#FDE8E8';
                  borderStyle = '1.5px solid #E02424';
                  colorStyle = '#9B1C1C';
                } else {
                  bgStyle = 'transparent';
                  borderStyle = '1.5px solid transparent';
                  colorStyle = '#9CA3AF';
                }
              } else if (isSelected) {
                bgStyle = '#FEF3C7';
                borderStyle = '1.5px solid #FBBF24';
                colorStyle = '#4B2A14';
              }

              return (
                <button
                  key={oIdx}
                  onClick={() => handleAnswerClick(oIdx, opt.isCorrect)}
                  disabled={isAnswered}
                  className="w-100 text-left font-bold text-xs transition-all py-3 px-4"
                  style={{
                    backgroundColor: bgStyle,
                    color: colorStyle,
                    border: borderStyle,
                    borderRadius: '8px',
                    cursor: isAnswered ? 'default' : 'pointer',
                    boxShadow: isSelected && !isAnswered ? '2px 2px 0px var(--color-text)' : 'none',
                    borderStyle: isSelected || (isAnswered && (opt.isCorrect || isSelected)) ? 'solid' : 'dashed',
                    borderColor: isSelected || (isAnswered && (opt.isCorrect || isSelected)) ? undefined : '#D1D5DB'
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div className="mt-5 flex-space-between animate-pop-in">
              <div className="font-extrabold text-[10px]">
                {questions[currentIdx].options[selectedOpt].isCorrect ? (
                  <span className="text-green-600">🎉 Benar! Hebat!</span>
                ) : (
                  <span className="text-red-500">❌ Kurang tepat.</span>
                )}
              </div>
              <button 
                onClick={handleNext}
                className="btn-nav-next text-[10px] py-1.5 px-3"
              >
                {currentIdx < questions.length - 1 ? "Soal Berikutnya" : "Lihat Nilai"} ➔
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="quiz-question-box max-w-xs mx-auto text-center p-5 mt-4">
          <div className="w-16 h-16 rounded-full border-2 border-[#4B2A14] bg-[#FFFEEF] flex-center mx-auto mb-3 font-black text-xl text-[#F2722E]">
            {finalScore}
          </div>
          <h3 className="font-extrabold text-sm text-[#4B2A14] mb-1">Nilai Kuis</h3>
          <p className="text-[10px] font-bold text-gray-500 mb-4">
            {finalScore === 100 ? "Luar biasa!" : "Bagus, pelajari lagi untuk hasil maksimal!"}
          </p>
          <button onClick={handleRestart} className="btn-nav-prev text-[10px] px-2.5 py-0.5">
            Coba Kuis Lagi
          </button>
        </div>
      )}
    </div>
  );
};

/* ========================================================
   SCREEN 12: GAME DRAG & DROP
   ======================================================== */
export const ScreenGameDrag = ({ savedGameCompleted, onSaveGameCompleted }) => {
  const items = [
    { id: 'i1', name: 'Singkong', image: rawCassavaImg, target: 'brownies' },
    { id: 'i2', name: 'Ubi Ungu', image: purplePotatoImg, target: 'bakpao' },
    { id: 'i3', name: 'Tepung Jagung', image: cornFlourImg, target: 'cookies' }
  ];

  const targets = [
    { type: 'brownies', label: 'Brownies', image: browniesFoodImg },
    { type: 'bakpao', label: 'Bakpao', image: bakpaoFoodImg },
    { type: 'cookies', label: 'Cookies', image: cookiesFoodImg }
  ];

  const [selectedItem, setSelectedItem] = useState(null);
  const [matches, setMatches] = useState({});
  const [isCompleted, setIsCompleted] = useState(savedGameCompleted || false);
  const [errorZone, setErrorZone] = useState(null);

  const handleSelectCard = (item) => {
    if (isCompleted) return;
    setSelectedItem(item);
  };

  const handleSelectZone = (targetType) => {
    if (!selectedItem || isCompleted) return;

    if (selectedItem.target === targetType) {
      setMatches(prev => ({ ...prev, [targetType]: selectedItem }));
      setSelectedItem(null);

      const currentMatches = { ...matches, [targetType]: selectedItem };
      if (Object.keys(currentMatches).length === items.length) {
        setIsCompleted(true);
        onSaveGameCompleted(true);
        playConfetti();
      }
    } else {
      setErrorZone(targetType);
      setTimeout(() => setErrorZone(null), 500);
    }
  };

  const handleDragStart = (e, item) => {
    e.dataTransfer.setData('text/plain', JSON.stringify(item));
  };

  const handleDrop = (e, targetType) => {
    e.preventDefault();
    const dataStr = e.dataTransfer.getData('text/plain');
    if (!dataStr) return;
    try {
      const item = JSON.parse(dataStr);
      if (item.target === targetType) {
        setMatches(prev => ({ ...prev, [targetType]: item }));
        const currentMatches = { ...matches, [targetType]: item };
        if (Object.keys(currentMatches).length === items.length) {
          setIsCompleted(true);
          onSaveGameCompleted(true);
          playConfetti();
        }
      } else {
        setErrorZone(targetType);
        setTimeout(() => setErrorZone(null), 500);
      }
    } catch (err) {}
  };

  const handleReset = () => {
    setMatches({});
    setSelectedItem(null);
    setIsCompleted(false);
    onSaveGameCompleted(false);
  };

  return (
    <div className="py-4 max-w-4xl mx-auto animate-pop-in text-center">
      <h2 className="text-lg md:text-xl mb-1 text-[#4B2A14] font-black">
        Pasangkan Bahannya!
      </h2>
      <p className="text-[10px] font-bold text-gray-500 mb-6">
        Geser bahan lokal ke hasil olahan yang paling tepat. <br />
        <span className="text-orange-600">(Sentuh bahan di kiri, lalu sentuh kotak tujuannya di kanan)</span>
      </p>

      {!isCompleted ? (
        <div className="matching-game-container max-w-md mx-auto" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', alignItems: 'stretch' }}>
          {/* Left Side: Draggable Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {items.map((item) => {
              const isMatched = Object.values(matches).some(m => m.id === item.id);
              const isSelected = selectedItem?.id === item.id;
              
              if (isMatched) {
                return (
                  <div
                    key={item.id}
                    className="match-drag-item text-xs py-2 px-3"
                    style={{ opacity: 0.3, cursor: 'default', display: 'flex', alignItems: 'center', gap: '8px', width: '100%', height: '54px', backgroundColor: '#e2e8f0', borderColor: '#cbd5e1', boxShadow: 'none' }}
                  >
                    <div style={{ width: '32px', height: '32px', borderRadius: '6px', overflow: 'hidden', border: '1.5px solid #cbd5e1', backgroundColor: '#fff', flexShrink: 0 }}>
                      <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1)' }} />
                    </div>
                    <span className="font-extrabold" style={{ fontSize: '0.8rem', color: '#64748b' }}>{item.name}</span>
                  </div>
                );
              }

              return (
                <div
                  key={item.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, item)}
                  onClick={() => handleSelectCard(item)}
                  className={`match-drag-item text-xs py-2 px-3 ${isSelected ? 'ring-2 ring-orange-500 scale-105' : ''}`}
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'grab', width: '100%', height: '54px' }}
                >
                  <div style={{ width: '32px', height: '32px', borderRadius: '6px', overflow: 'hidden', border: '1.5px solid var(--color-text)', backgroundColor: '#fff', flexShrink: 0 }}>
                    <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <span className="font-extrabold" style={{ fontSize: '0.8rem' }}>{item.name}</span>
                </div>
              );
            })}
          </div>

          {/* Right Side: Drop Zones */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {targets.map((tgt) => {
              const matched = matches[tgt.type];
              const isError = errorZone === tgt.type;

              return (
                <div
                  key={tgt.type}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => handleDrop(e, tgt.type)}
                  onClick={() => handleSelectZone(tgt.type)}
                  className={`match-drop-item text-xs py-2 ${
                    isError ? 'shake-element border-red-500 bg-red-50' : ''
                  } ${matched ? 'bg-emerald-50 border-solid border-green-500 text-emerald-800' : ''}`}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', minHeight: '54px', height: '54px', cursor: 'pointer' }}
                >
                  {matched ? (
                    <>
                      <div style={{ width: '28px', height: '28px', borderRadius: '6px', overflow: 'hidden', border: '1.5px solid var(--color-text)', backgroundColor: '#fff', flexShrink: 0 }}>
                        <img src={matched.image} alt={matched.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <span className="font-bold" style={{ fontSize: '0.75rem' }}>✓ {matched.name} cocok!</span>
                    </>
                  ) : (
                    <>
                      <div style={{ width: '36px', height: '36px', borderRadius: '8px', overflow: 'hidden', border: '2px dashed #A34E17', backgroundColor: '#FDF8F3', flexShrink: 0 }}>
                        <img src={tgt.image} alt={tgt.label} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }} />
                      </div>
                      <span className="font-bold" style={{ fontSize: '0.75rem', color: '#7c4a1a' }}>{tgt.label}</span>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="discussion-box bg-white max-w-xs mx-auto text-center p-5">
          <div className="text-3xl mb-1">🎉</div>
          <h3 className="font-extrabold text-sm text-green-700 mb-1">Hebat! Semua Cocok</h3>
          <p className="text-[10px] font-bold text-gray-500 mb-4">Semua bahan lokal telah dicocokkan dengan benar!</p>
          <button onClick={handleReset} className="btn-nav-prev text-xs px-2.5 py-0.5">
            Coba Lagi
          </button>
        </div>
      )}
    </div>
  );
};

/* ========================================================
   SCREEN 13: GAME RODA KREATIF
   ======================================================== */
export const ScreenRodaKreatif = ({ savedWheelData, onSaveWheelData }) => {
  const categories = [
    { label: "Peluang Usaha", color: "#EA580C", question: "Mengapa brownies singkong memiliki peluang usaha lebih besar dari singkong rebus mentah?" },
    { label: "Modifikasi", color: "#EAB308", question: "Sebutkan 3 macam modifikasi resep pada produk donat berbahan singkong!" },
    { label: "Bahan Lokal", color: "#10B981", question: "Sebutkan 2 bahan pangan lokal pengganti terigu selain singkong!" },
    { label: "Kreativitas", color: "#92400E", question: "Bagaimana cara membuat tampilan bolu kukus singkong menarik bagi generasi muda?" },
    { label: "Harga Jual", color: "#854D0E", question: "Jika modal membuat bolu singkong Rp 4.000, berapa harga jual yang tepat dan berikan alasannya?" }
  ];

  const canvasRef = useRef(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedCat, setSelectedCat] = useState(savedWheelData?.category || null);
  const [answer, setAnswer] = useState(savedWheelData?.answer || "");
  const [submitted, setSubmitted] = useState(!!savedWheelData?.answer);

  const getAngleForCategory = (cat) => {
    if (!cat) return 0;
    const idx = categories.findIndex(c => c.label === cat.label);
    if (idx === -1) return 0;
    return (234 - idx * 72 + 360) % 360;
  };

  const [currentAngle, setCurrentAngle] = useState(() => {
    if (savedWheelData?.category) {
      return getAngleForCategory(savedWheelData.category);
    }
    return 0;
  });

  useEffect(() => {
    drawWheel(currentAngle);
  }, [currentAngle]);

  const drawWheel = (angle) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Clear rect on full 360x360 canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    // Scale by 2 for crisp High-DPI text/render
    ctx.scale(2, 2);

    const size = 180; // virtual size
    const center = size / 2;
    const radius = center - 8;

    ctx.save();
    ctx.translate(center, center);
    ctx.rotate((angle * Math.PI) / 180);

    const arc = (2 * Math.PI) / categories.length;

    categories.forEach((cat, i) => {
      const angleStart = i * arc;
      const angleEnd = (i + 1) * arc;

      ctx.beginPath();
      ctx.fillStyle = cat.color;
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, radius, angleStart, angleEnd);
      ctx.lineTo(0, 0);
      ctx.fill();
      
      ctx.strokeStyle = "#4B2A14";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.save();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold 10px Nunito";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.rotate(angleStart + arc / 2);
      ctx.fillText(cat.label, radius - 12, 0);
      ctx.restore();
    });

    ctx.restore();
    ctx.restore();
  };

  const handleSpin = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setSelectedCat(null);
    setAnswer("");
    setSubmitted(false);

    const spinRounds = 4 + Math.random() * 3;
    const spinDegree = spinRounds * 360 + Math.random() * 360;
    const duration = 2500;
    const start = performance.now();

    const animate = (timestamp) => {
      const elapsed = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const angle = easeProgress * spinDegree;
      
      drawWheel(angle);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setIsSpinning(false);
        const normalizedAngle = (360 - (angle % 360) + 270) % 360;
        const arcDegrees = 360 / categories.length;
        const chosenIdx = Math.floor(normalizedAngle / arcDegrees) % categories.length;
        
        const chosenCat = categories[chosenIdx];
        const finalAngle = getAngleForCategory(chosenCat);
        
        setCurrentAngle(finalAngle);
        setSelectedCat(chosenCat);
        onSaveWheelData({ category: chosenCat });
        playConfetti();
      }
    };

    requestAnimationFrame(animate);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (answer.trim()) {
      setSubmitted(true);
      onSaveWheelData({ category: selectedCat, answer });
      playConfetti();
    }
  };

  return (
    <div className="py-4 max-w-4xl mx-auto animate-pop-in text-center">
      <div className="text-center mb-4">
        <h2 className="text-lg md:text-xl text-[#4B2A14] font-black">
          Roda Kreativitas
        </h2>
        <p className="text-[10px] font-bold text-gray-500">
          Putar roda untuk mendapatkan tantangan belajar hari ini!
        </p>
      </div>

      <div className="wheel-wrapper-center">
        {/* Outer wrapper: position relative + overflow visible so arrow is never clipped */}
        <div style={{ position: 'relative', width: '180px', height: '200px', margin: '0 auto' }}>
          {/* Arrow pointer fixed at top-center, pointing DOWN into the wheel */}
          <svg 
            style={{ 
              position: 'absolute', 
              top: '0px', 
              left: '50%', 
              transform: 'translateX(-50%)',
              width: '24px', 
              height: '24px', 
              zIndex: 20,
              filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.4))'
            }}
            viewBox="0 0 24 24"
          >
            {/* Downward pointing triangle */}
            <polygon 
              points="12,24 0,0 24,0" 
              fill="#A34E17" 
              stroke="#4B2A14" 
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
          {/* Canvas positioned below the arrow */}
          <canvas 
            ref={canvasRef} 
            width={360} 
            height={360} 
            style={{ 
              position: 'absolute',
              bottom: '0px',
              left: '0px',
              width: '180px', 
              height: '180px', 
              borderRadius: '50%'
            }} 
            className="border-2 border-[#4B2A14] bg-white shadow-sm" 
          />
        </div>

        <button 
          onClick={handleSpin} 
          disabled={isSpinning}
          className="wheel-btn text-xs py-2 px-5 mt-4"
        >
          {isSpinning ? 'MEMUTAR...' : 'PUTAR SEKARANG!'}
        </button>
      </div>

      {selectedCat && (
        <div className="discussion-box bg-white max-w-xs mx-auto mt-6 animate-pop-in p-4 text-left">
          <div className="inline-block bg-[#FDF1E6] border border-[#4B2A14] text-[9px] font-black px-2 py-0.5 rounded-full mb-2 text-[#4B2A14]">
            TANTANGAN: {selectedCat.label}
          </div>
          <p className="font-extrabold text-xs text-[#4B2A14] mb-3">
            ❓ {selectedCat.question}
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex-column" style={{ gap: '8px' }}>
              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Tuliskan ide jawaban kreatifmu..."
                className="form-textarea text-[10px] font-bold"
                rows="2"
                required
              />
              <button type="submit" className="btn-action-orange text-[10px] py-1.5">
                Kirim Jawaban
              </button>
            </form>
          ) : (
            <div className="bg-[#ECFDF5] border border-green-400 rounded-lg p-2 text-[10px] font-bold text-[#4B2A14]">
              <p className="text-emerald-800 italic">"{answer}"</p>
              <p className="text-emerald-700 mt-1">✓ Jawaban terkirim!</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/* ========================================================
   SCREEN 14: REFLEKSI
   ======================================================== */
export const ScreenRefleksi = ({ savedReflection, onSaveReflection }) => {
  const [selectedMood, setSelectedMood] = useState(savedReflection?.mood || null);
  const [q1, setQ1] = useState(savedReflection?.q1 || "");
  const [q2, setQ2] = useState(savedReflection?.q2 || "");
  const [q3, setQ3] = useState(savedReflection?.q3 || "");
  const [submitted, setSubmitted] = useState(!!savedReflection);

  const moods = [
    { label: "Senang",   emoji: "😊", val: "senang" },
    { label: "Berpikir", emoji: "🤔", val: "berpikir" },
    { label: "Bingung",  emoji: "🤯", val: "bingung" },
    { label: "Lelah",    emoji: "🥱", val: "lelah" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedMood) {
      alert("Pilih emotikon perasaanmu terlebih dahulu!");
      return;
    }
    onSaveReflection({ mood: selectedMood, q1, q2, q3 });
    setSubmitted(true);
    playConfetti();
  };

  return (
    <div className="animate-pop-in" style={{ maxWidth: '680px', margin: '0 auto', padding: '24px 16px' }}>
      {/* Header */}
      <h2 style={{ textAlign: 'center', fontSize: '1.4rem', fontWeight: 900, color: '#C0501A', marginBottom: '4px' }}>
        Refleksi Belajar
      </h2>
      <p style={{ textAlign: 'center', fontSize: '0.78rem', color: '#7c5a3a', marginBottom: '20px', fontWeight: 600 }}>
        Bagaimana perasaanmu setelah belajar hari ini?
      </p>

      {/* Mood Picker Row */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '24px' }}>
        {moods.map((m) => (
          <button
            key={m.val}
            type="button"
            onClick={() => !submitted && setSelectedMood(m.val)}
            disabled={submitted}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
              padding: '14px 18px',
              borderRadius: '14px',
              border: selectedMood === m.val ? '2.5px solid #C0501A' : '2px solid #c9bba8',
              backgroundColor: selectedMood === m.val ? '#FEE9D6' : '#fff',
              cursor: submitted ? 'default' : 'pointer',
              transform: selectedMood === m.val ? 'scale(1.06)' : 'scale(1)',
              transition: 'all 0.18s ease',
              boxShadow: selectedMood === m.val ? '0 2px 8px rgba(192,80,26,0.18)' : 'none',
              minWidth: '72px',
            }}
          >
            <span style={{ fontSize: '1.9rem', lineHeight: 1 }}>{m.emoji}</span>
            <span style={{ fontSize: '0.68rem', fontWeight: 800, color: '#4B2A14' }}>{m.label}</span>
          </button>
        ))}
      </div>

      {/* Questions Card */}
      <div style={{
        background: '#fff',
        border: '2px solid #4B2A14',
        borderRadius: '16px',
        padding: '24px 28px',
        marginBottom: '24px',
        boxShadow: '0 3px 12px rgba(75,42,20,0.10)',
      }}>
        <form onSubmit={handleSubmit}>
          {/* Q1 */}
          <div style={{ marginBottom: '20px' }}>
            <p style={{ fontSize: '0.78rem', fontWeight: 800, color: '#C0501A', marginBottom: '8px' }}>
              1. Apa hal paling menarik yang kamu pelajari hari ini?
            </p>
            <textarea
              value={q1}
              onChange={(e) => setQ1(e.target.value)}
              disabled={submitted}
              placeholder="Tuliskan jawabanmu di sini..."
              required
              rows={3}
              style={{
                width: '100%', boxSizing: 'border-box',
                border: '1.5px dashed #c9bba8', borderRadius: '10px',
                padding: '10px 12px', fontSize: '0.76rem', fontWeight: 600,
                color: '#4B2A14', resize: 'none', outline: 'none',
                background: submitted ? '#f9f5f1' : '#fff',
                fontFamily: 'inherit',
              }}
            />
          </div>

          {/* Q2 */}
          <div style={{ marginBottom: '20px' }}>
            <p style={{ fontSize: '0.78rem', fontWeight: 800, color: '#C0501A', marginBottom: '8px' }}>
              2. Bagian mana yang menurutmu paling sulit?
            </p>
            <textarea
              value={q2}
              onChange={(e) => setQ2(e.target.value)}
              disabled={submitted}
              placeholder="Ceritakan kesulitanmu..."
              required
              rows={3}
              style={{
                width: '100%', boxSizing: 'border-box',
                border: '1.5px dashed #c9bba8', borderRadius: '10px',
                padding: '10px 12px', fontSize: '0.76rem', fontWeight: 600,
                color: '#4B2A14', resize: 'none', outline: 'none',
                background: submitted ? '#f9f5f1' : '#fff',
                fontFamily: 'inherit',
              }}
            />
          </div>

          {/* Q3 */}
          <div style={{ marginBottom: '8px' }}>
            <p style={{ fontSize: '0.78rem', fontWeight: 800, color: '#C0501A', marginBottom: '8px' }}>
              3. Apa yang ingin kamu coba masak selanjutnya?
            </p>
            <textarea
              value={q3}
              onChange={(e) => setQ3(e.target.value)}
              disabled={submitted}
              placeholder="Rencana kuliner selanjutnya..."
              required
              rows={3}
              style={{
                width: '100%', boxSizing: 'border-box',
                border: '1.5px dashed #c9bba8', borderRadius: '10px',
                padding: '10px 12px', fontSize: '0.76rem', fontWeight: 600,
                color: '#4B2A14', resize: 'none', outline: 'none',
                background: submitted ? '#f9f5f1' : '#fff',
                fontFamily: 'inherit',
              }}
            />
          </div>

          {/* Submit / Done */}
          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            {!submitted ? (
              <button
                type="submit"
                style={{
                  background: 'linear-gradient(135deg, #F2722E 0%, #C0501A 100%)',
                  color: '#fff', fontWeight: 900, fontSize: '0.88rem',
                  padding: '12px 48px', borderRadius: '12px', border: 'none',
                  cursor: 'pointer', boxShadow: '0 4px 14px rgba(242,114,46,0.35)',
                  transition: 'transform 0.15s ease, box-shadow 0.15s ease',
                  letterSpacing: '0.02em',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(242,114,46,0.45)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 14px rgba(242,114,46,0.35)'; }}
              >
                Selesai Refleksi
              </button>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                <div style={{ background: '#ECFDF5', border: '1.5px solid #6ee7b7', borderRadius: '10px', padding: '10px 24px', color: '#065f46', fontWeight: 800, fontSize: '0.8rem' }}>
                  🎉 Refleksi berhasil disimpan!
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  style={{ fontSize: '0.72rem', fontWeight: 700, color: '#7c5a3a', background: 'none', border: '1.5px solid #c9bba8', borderRadius: '8px', padding: '4px 16px', cursor: 'pointer' }}
                >
                  Ubah Jawaban
                </button>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

/* ========================================================
   SCREEN 15: PENUTUP
   ======================================================== */
export const ScreenPenutup = () => {
  useEffect(() => {
    playConfetti();
    const t = setTimeout(playConfetti, 1000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="py-4 animate-pop-in">
      <h2 className="text-center mb-6 text-[#4B2A14] font-black" style={{ fontSize: '1.5rem' }}>
        Halaman 15: Penutup
      </h2>

      <div className="layout-split">
        {/* Left: Bu Ayu Avatar */}
        <div className="flex-center w-100">
          <img 
            src={buAyuAvatar} 
            alt="Bu Ayu" 
            className="img-medium-square"
            style={{ maxWidth: '240px' }}
          />
        </div>

        {/* Right: Penutup speech bubble & banner */}
        <div className="flex-column text-left">
          <div className="bg-[#FEF2E6] clean-border border-[#FFC32B] text-[#F2722E] font-black px-6 py-2.5 rounded-full text-lg inline-block shadow-sm w-fit">
            🎉 Selamat! Anda Selesai! 🎉
          </div>

          <div className="speech-bubble-side">
            <span className="text-xs font-black text-[#F2722E] block mb-1">PESAN PENUTUP BU AYU</span>
            <p className="font-semibold text-sm leading-relaxed italic">
              "Bahan sederhana bukan berarti tidak bernilai. Dengan kreativitas, inovasi, dan kemauan belajar, singkong dapat berubah menjadi produk modern yang memiliki nilai jual tinggi. Jadilah pribadi yang kreatif dan berani mencoba!"
            </p>
          </div>

          <div className="narrative-box-below bg-white text-xs">
            <h4 className="font-black text-[#7C3AED] mb-1">🎉 Sukses Selalu!</h4>
            Teruslah berkarya dan manfaatkan potensi pangan lokal sekitar sebagai peluang usaha wirausaha mandiri Anda.
          </div>
        </div>
      </div>
    </div>
  );
};

/* ========================================================
   SCREEN 16: DEVELOPER CREDITS
   ======================================================== */
export const ScreenDeveloper = () => {
  return (
    <div className="py-4 max-w-3xl mx-auto animate-pop-in">
      <h2 className="text-xl md:text-2xl text-center mb-6 text-[#4B2A14] font-black">
        Identitas Pengembang
      </h2>

      <div className="discussion-box bg-white p-5 max-w-xs mx-auto">
        <div className="flex-column" style={{ alignItems: 'center', textAlign: 'center', gap: '12px' }}>
          <div className="flex-center rounded-full border-3 border-[#4B2A14] bg-[#FFFEEF] overflow-hidden" style={{ width: '64px', height: '64px' }}>
            <User size={28} className="text-[#F2722E]" />
          </div>
          <div>
            <h3 className="font-black text-base text-[#F2722E]">Yuhanis, S.Pd.</h3>
            <p className="text-[10px] font-bold text-gray-500">Pendidik Keterampilan Tata Boga</p>
          </div>

          <div className="border-t border-dashed border-gray-200 pt-2.5 w-100 text-[10px] font-bold text-[#4B2A14] space-y-0.5">
            <p>SPNF SKB Kota Bukittinggi</p>
            <p>Program Pendidikan Kesetaraan Paket C</p>
            <p>Tahun: 2026</p>
          </div>

          <div className="flex-column w-100" style={{ gap: '8px', paddingTop: '6px' }}>
            <a href="https://wa.me/6282284060833" target="_blank" rel="noreferrer" className="clean-border-sm p-1.5 bg-emerald-50 text-emerald-800 text-[10px] font-bold flex-center" style={{ gap: '6px' }}>
              <Phone size={10} /> WA : 082284060833
            </a>
            <a href="https://instagram.com/ayue_come" target="_blank" rel="noreferrer" className="clean-border-sm p-1.5 bg-pink-50 text-pink-800 text-[10px] font-bold flex-center" style={{ gap: '6px' }}>
              <span>📷</span> IG : @ayue_come
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="clean-border-sm p-1.5 bg-blue-50 text-blue-800 text-[10px] font-bold flex-center" style={{ gap: '6px' }}>
              <span>👤</span> FB : AyUee Come
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
