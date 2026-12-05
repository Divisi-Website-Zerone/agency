'use client';

import { useEffect } from "react";

export default function Home() {
  // Client scripts (plans render, timer, marquee, parallax, floating nav,
  // Lenis init) run only after hydration, via dynamic import of the
  // verbatim scripts from the preview export.
  useEffect(() => {
    void import("../lib/agency-scripts");
  }, []);

  return (
    <>
  <div className="wrap">
    <header>
      <a className="logo" href="#top" aria-label="Agency Creative — beranda">
        <span className="mark">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3.5 21 20.5h-3.6L12 9.4 6.6 20.5H3Z" fill="#fff" />
            <circle cx="12" cy="16.6" r="1.8" fill="#fff" />
          </svg>
        </span>
        <span>Agency Creative</span>
      </a>
      <nav className="main" aria-label="Navigasi utama">
        <a href="#keunggulan">Keunggulan</a>
        <a href="#layanan">Layanan</a>
        <a href="#teknologi">Teknologi</a>
        <a href="#portfolio">Portfolio</a>
        <a href="#paket">Paket</a>
      </nav>
      <div className="head-actions">
        <a className="signin" href="#cara-kerja">Cara Kerja</a>
        <a className="btn ghost" href="#konsultasi">Mulai Proyek</a>
        <button className="burger" id="burger" aria-label="Buka menu" aria-expanded="false">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#121314" strokeWidth="2" strokeLinecap="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>
    </header>
    <div className="mobile-nav" id="mobileNav">
      <a href="#keunggulan">Keunggulan</a>
      <a href="#layanan">Layanan</a>
      <a href="#teknologi">Teknologi</a>
      <a href="#portfolio">Portfolio</a>
      <a href="#paket">Paket</a>
      <a href="#cara-kerja">Cara Kerja</a>
    </div>
    <nav className="float-nav" id="floatNav" aria-label="Menu melayang">
      <a href="#keunggulan">Keunggulan</a>
      <a href="#layanan">Layanan</a>
      <a href="#teknologi">Teknologi</a>
      <a href="#portfolio">Portfolio</a>
      <a href="#paket">Paket</a>
    </nav>
    <main id="top">
      <div className="hero-outer">
        <div className="hero">
          <div className="hero-center">
            <div className="hero-tile" aria-hidden="true">
              <span className="mark lg">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3.5 21 20.5h-3.6L12 9.4 6.6 20.5H3Z" fill="#fff" />
                  <circle cx="12" cy="16.6" r="1.8" fill="#fff" />
                </svg>
              </span>
            </div>
            <h1>
              Rancang, bangun, dan luncurkan
              <br />
              <span className="gray">semua dalam satu tempat</span>
            </h1>
            <p className="lead">Agency Creative membantu bisnis bertumbuh lewat website, aplikasi, CRM, CMS, dan desain UI/UX — dikerjakan satu tim, dari ide sampai rilis.</p>
            <a className="btn blue" href="#konsultasi">Konsultasi Gratis</a>
          </div>
          <div className="note-wrap" aria-hidden="true">
            <div className="sheet sheet-note" />
            <div className="note">
              <b>Catat ide, kejar detailnya, dan wujudkan lebih banyak karya dengan mudah.</b>
            </div>
            <div className="check-card">
              <span className="check-box">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </span>
            </div>
          </div>
          <div className="remind-wrap" aria-hidden="true">
            <div className="sheet sheet-r" />
            <div className="remind">
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
                <h4>Pengingat</h4>
                <span className="tab">Meeting</span>
              </div>
              <div className="meet">
                <b>Meeting hari ini</b>
                <span className="sub2">Brief dengan tim klien</span>
                <div className="time-label">Waktu</div>
                <span className="time-chip">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                  13:00 - 13:45
                </span>
              </div>
            </div>
            <div className="watch-card">
              <svg width="52" height="58" viewBox="0 0 54 60" fill="none" strokeLinecap="round">
                <path d="M27 2v6M20 2h14" stroke="#121314" strokeWidth="3" />
                <path d="M45 13l4-4" stroke="#121314" strokeWidth="3" />
                <circle cx="27" cy="37" r="20" stroke="#121314" strokeWidth="3" />
                <path d="M27 21v3M27 50v3M11 37h3M40 37h3" stroke="#121314" strokeWidth="2.4" />
                <path d="M27 37V25" stroke="#121314" strokeWidth="3" />
                <path d="M27 37l7 5" stroke="#e0332b" strokeWidth="3" />
              </svg>
            </div>
          </div>
          <div className="folder tasks-folder" aria-hidden="true">
            <h4>Proyek hari ini</h4>
            <div className="t-item">
              <div className="t-top">
                <span className="t-ic" style={{background: '#f4511e'}}>4</span>
                <b>Ide baru untuk kampanye brand</b>
                <span className="t-avs">
                  <i style={{background: '#ff9f43'}}>RW</i>
                  <i style={{background: '#54a0ff'}}>BP</i>
                </span>
              </div>
              <div className="t-meta">
                <span>10 Sep</span>
                <span className="t-bar">
                  <i style={{width: '60%', background: 'linear-gradient(90deg,#18c6e7,#1877f2)'}} />
                </span>
                <span className="t-pct">60%</span>
              </div>
            </div>
            <div className="t-item">
              <div className="t-top">
                <span className="t-ic" style={{background: '#2eb67d'}}>3</span>
                <b>Desain UI aplikasi #4</b>
                <span className="t-avs">
                  <i style={{background: '#a259ff'}}>DS</i>
                  <i style={{background: '#13bde3'}}>NA</i>
                </span>
              </div>
              <div className="t-meta">
                <span>18 Sep</span>
                <span className="t-bar">
                  <i style={{width: '100%', background: 'linear-gradient(90deg,#18c6e7,#1877f2 72%,#ff5a4d)'}} />
                </span>
                <span className="t-pct">112%</span>
              </div>
            </div>
          </div>
          <div className="folder int-folder" aria-hidden="true">
            <h4>100+ Integrasi</h4>
            <div className="int-tiles">
              <div className="app-tile t1">
                <span style={{fontSize: '36px', fontWeight: '900', color: '#d93025', lineHeight: '1'}}>M</span>
              </div>
              <div className="app-tile t2">
                <span className="slack-dots">
                  <i style={{background: '#36c5f0'}} />
                  <i style={{background: '#e01e5a'}} />
                  <i style={{background: '#2eb67d'}} />
                  <i style={{background: '#ecb22e'}} />
                </span>
              </div>
              <div className="app-tile t3">
                <span className="cal-ic">
                  <i />
                  <b>31</b>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <section id="keunggulan">
        <div className="container center">
          <span className="eyebrow">Keunggulan</span>
          <h2 style={{marginTop: '22px'}}>
            Selesaikan tantangan terbesar
            <br />
            bisnis Anda
          </h2>
          <div className="sol-grid">
            <article>
              <span className="sol-ic">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7z" />
                  <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
                </svg>
              </span>
              <p>
                <b>Satu tim, semua keahlian.</b>
                {' '}Desainer UI/UX, developer, dan project manager bekerja dalam satu tim — tidak ada lempar tanggung jawab ke pihak ketiga.
              </p>
            </article>
            <article>
              <span className="sol-ic">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M8 6h13M8 12h13M8 18h13" />
                  <path d="M3.5 6l1 1 2-2M3.5 12l1 1 2-2M3.5 18l1 1 2-2" />
                </svg>
              </span>
              <p>
                <b>Dibangun sesuai proses bisnis.</b>
                {' '}Prioritaskan fitur yang paling berdampak lebih dulu, supaya tim Anda bisa fokus pada hal yang paling penting.
              </p>
            </article>
            <article>
              <span className="sol-ic">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="10" cy="8" r="3.5" />
                  <path d="M3.5 20c.6-3.4 3.2-5 6.5-5s5.9 1.6 6.5 5" />
                  <path d="M18.5 5.5v5M16 8h5" />
                </svg>
              </span>
              <p>
                <b>Semua pihak bertanggung jawab</b>
                {' '}tanpa perlu dicek terus-menerus — progres, milestone, dan revisi terpantau jelas di dashboard proyek.
              </p>
            </article>
          </div>
          <div className="dash-wrap" id="cara-kerja">
            <div className="dash-frame">
              <div className="float-date" aria-hidden="true">20</div>
              <div className="float-check" aria-hidden="true">
                <span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </span>
              </div>
              <div className="dash" role="img" aria-label="Preview dashboard proyek Agency Creative: daftar tugas proyek, pelacak waktu tim, aktivitas dan kepuasan klien">
                <aside className="side">
                  <div className="logo">
                    <span className="mark">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 3.5 21 20.5h-3.6L12 9.4 6.6 20.5H3Z" fill="#fff" />
                        <circle cx="12" cy="16.6" r="1.8" fill="#fff" />
                      </svg>
                    </span>
                    Agency Creative
                  </div>
                  <a className="create" href="#konsultasi" tabIndex={-1}>⊕  Buat Proyek</a>
                  <h5>UMUM</h5>
                  <a className="on" href="#top" tabIndex={-1}>⌂ Beranda</a>
                  <a href="#top" tabIndex={-1}>
                    ▦ Proyek Saya{' '}
                    <span className="cnt">12</span>
                  </a>
                  <a href="#top" tabIndex={-1}>
                    ✉ Inbox{' '}
                    <span className="cnt">5</span>
                  </a>
                  <a href="#top" tabIndex={-1}>▤ Laporan</a>
                  <a href="#top" tabIndex={-1}>▣ Portofolio</a>
                  <a href="#top" tabIndex={-1}>
                    ◎ Target{' '}
                    <span className="cnt">8</span>
                  </a>
                  <h5>PROYEK AKTIF</h5>
                  <a href="#top" tabIndex={-1}>
                    <span className="dot" style={{background: '#1877f2'}} />
                    CRM Sales
                  </a>
                  <a href="#top" tabIndex={-1}>
                    <span className="dot" style={{background: '#ffad0d'}} />
                    Website Company Profile
                  </a>
                  <a href="#top" tabIndex={-1}>
                    <span className="dot" style={{background: '#13bde3'}} />
                    Aplikasi Mobile
                  </a>
                  <a href="#top" tabIndex={-1}>
                    <span className="dot" style={{background: '#e75480'}} />
                    Branding &amp; UI/UX
                  </a>
                </aside>
                <div className="dash-main">
                  <div className="dash-topbar">
                    <span className="dt">▦  Senin, 30 September</span>
                    <span className="sp" />
                    <span className="icon-btn">⌕</span>
                    <span className="icon-btn">♡</span>
                    <span className="avatar">
                      <b>AC</b>
                      {' '}Partner ▾
                    </span>
                    <span className="customize">Sesuaikan ⚙</span>
                  </div>
                  <h3>
                    <span>Selamat pagi,</span>
                    {' '}Partner
                  </h3>
                  <div className="dash-grid">
                    <div className="panel">
                      <h4>
                        ✎ Daftar tugas{' '}
                        <span className="dots">⋮</span>
                      </h4>
                      <div className="todo-new">+ Buat baru</div>
                      <div className="todo-item">
                        <span className="cb" />
                        <span>Selesaikan presentasi sales untuk meeting klien pukul 14.00 🔥</span>
                      </div>
                      <div className="todo-item done">
                        <span className="cb on">
                          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round">
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                        </span>
                        <span>Kirim follow-up email ke calon leads</span>
                      </div>
                      <div className="todo-item">
                        <span className="cb" />
                        <span>Review dan setujui budget marketing 🔥</span>
                      </div>
                      <div className="todo-item done">
                        <span className="cb on">
                          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round">
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                        </span>
                        <span>Luangkan 10 menit untuk cek progres sprint</span>
                      </div>
                    </div>
                    <div className="panel">
                      <h4>
                        Pelacak waktu{' '}
                        <span className="dots">⋮</span>
                      </h4>
                      <div className="timer" id="timer">00:24:58</div>
                      <div className="timer-btns">
                        <span id="pauseBtn" role="button" aria-label="Jeda sesi fokus" style={{cursor: 'pointer'}}>Ⅱ</span>
                        <span className="stop">■</span>
                      </div>
                    </div>
                    <div className="panel">
                      <h4>Aktivitas</h4>
                      <div className="act-head">
                        <span />
                        <span className="act-tabs">
                          <b>mingguan</b>
                            harian
                        </span>
                      </div>
                      <div className="act-body">
                        <div className="act-stats">
                          <span>Jam kerja</span>
                          <b>
                            29
                            <i>/40</i>
                          </b>
                          <span style={{display: 'block', marginTop: '7px'}}>Tugas selesai</span>
                          <b>
                            8
                            <i>/12</i>
                          </b>
                          <span style={{display: 'block', marginTop: '7px'}}>Proyek selesai</span>
                          <b>
                            4
                            <i>/7</i>
                          </b>
                        </div>
                        <svg className="rings" viewBox="0 0 100 100" aria-hidden="true">
                          <circle cx="50" cy="50" r="44" fill="none" stroke="#eef1f5" strokeWidth="9" />
                          <circle cx="50" cy="50" r="44" fill="none" stroke="#f5a623" strokeWidth="9" strokeDasharray="276" strokeDashoffset="70" transform="rotate(-90 50 50)" strokeLinecap="round" />
                          <circle cx="50" cy="50" r="33" fill="none" stroke="#eef1f5" strokeWidth="9" />
                          <circle cx="50" cy="50" r="33" fill="none" stroke="#13bde3" strokeWidth="9" strokeDasharray="207" strokeDashoffset="55" transform="rotate(-90 50 50)" strokeLinecap="round" />
                          <circle cx="50" cy="50" r="22" fill="none" stroke="#eef1f5" strokeWidth="9" />
                          <circle cx="50" cy="50" r="22" fill="none" stroke="#0db894" strokeWidth="9" strokeDasharray="138" strokeDashoffset="42" transform="rotate(-90 50 50)" strokeLinecap="round" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="dash-grid2">
                    <div className="panel">
                      <h4>Pengingat</h4>
                      <div className="remind-mini">
                        <div>
                          Meeting hari ini
                          <small>Brief dengan tim klien</small>
                        </div>
                        <span className="time-chip">13:00 - 13:45</span>
                      </div>
                    </div>
                    <div className="panel">
                      <h4>Tugas yang saya tugaskan</h4>
                      <div className="assign-tabs">
                        <b>Akan datang</b>
                        <span>Terlambat</span>
                        <span>Selesai</span>
                      </div>
                      <div className="a-row">
                        <span className="a-ic" style={{background: '#f4511e'}}>4</span>
                        Ide baru untuk kampanye
                        <span className="a-bar">
                          <i style={{width: '60%'}} />
                        </span>
                        <span className="a-pct">60%</span>
                        <span className="a-av" style={{background: '#ff9f43'}}>RW</span>
                      </div>
                      <div className="a-row">
                        <span className="a-ic" style={{background: '#f5a623'}}>▣</span>
                        Ganti tombol CTA
                        <span className="a-bar">
                          <i style={{width: '27%'}} />
                        </span>
                        <span className="a-pct">27%</span>
                        <span className="a-av" style={{background: '#54a0ff'}}>BP</span>
                      </div>
                      <div className="a-row">
                        <span className="a-ic" style={{background: '#a259ff'}}>B</span>
                        Brand book baru
                        <span className="a-bar">
                          <i style={{width: '96%'}} />
                        </span>
                        <span className="a-pct">96%</span>
                        <span className="a-av" style={{background: '#a259ff'}}>DS</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="features" id="layanan">
        <div className="container center">
          <span className="eyebrow">Layanan</span>
          <h2 style={{marginTop: '22px'}}>
            Semua kebutuhan digital
            <br />
            dalam satu tempat
          </h2>
          <p className="sub">Lupakan repotnya mengurus banyak vendor yang terpisah-pisah untuk tiap kebutuhan.</p>
          <div className="svc-grid">
            <article className="svc a">
              <div className="lk-vis" aria-hidden="true">
                <div className="mk mk-browser">
                  <div className="bar">
                    <i style={{background: '#ff5f57'}} />
                    <i style={{background: '#febc2e'}} />
                    <i style={{background: '#28c840'}} />
                    <span className="url">bisnisanda.com</span>
                  </div>
                  <div className="bbody">
                    <div className="sk dark" style={{width: '58%'}} />
                    <div className="sk" style={{width: '82%', marginTop: '8px'}} />
                    <div className="sk" style={{width: '70%', marginTop: '6px'}} />
                    <span className="mk-btn">Lihat Layanan</span>
                    <div style={{display: 'flex', gap: '7px', marginTop: '13px'}}>
                      <div className="sk" style={{flex: '1', height: '30px', borderRadius: '7px'}} />
                      <div className="sk" style={{flex: '1', height: '30px', borderRadius: '7px'}} />
                      <div className="sk" style={{flex: '1', height: '30px', borderRadius: '7px'}} />
                    </div>
                  </div>
                </div>
                <div className="mk mk-publish">
                  <div className="pub-head">
                    <span className="ok">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </span>
                    Website Terbit
                  </div>
                  <div className="mk-row" style={{marginTop: '6px'}}>
                    <span style={{color: '#888', fontSize: '10.5px'}}>bisnisanda.com</span>
                    <small>Online</small>
                  </div>
                  <div className="mk-row">
                    <span className="cdot" style={{background: '#0db894'}} />
                    <span style={{fontSize: '10.5px'}}>SSL aktif &amp; aman</span>
                  </div>
                </div>
                <div className="mk mk-phone">
                  <div className="notch" />
                  <div className="sk dark" style={{width: '70%'}} />
                  <div className="sk" style={{width: '92%', marginTop: '6px'}} />
                  <div className="sk" style={{width: '84%', marginTop: '5px'}} />
                  <span className="mk-btn" style={{marginTop: '8px'}}>Pesan Sekarang</span>
                  <div className="sk" style={{height: '26px', borderRadius: '6px', marginTop: '9px'}} />
                </div>
                <div className="mk mk-traffic">
                  <h6>TRAFIK ORGANIK</h6>
                  <div style={{display: 'flex', alignItems: 'flex-end', gap: '10px'}}>
                    <div>
                      <b style={{fontSize: '17px'}}>+128%</b>
                      <div style={{fontSize: '9px', color: '#a9a9a9', marginTop: '2px'}}>6 bulan terakhir</div>
                    </div>
                    <div className="spark">
                      <i style={{height: '8px'}} />
                      <i style={{height: '12px'}} />
                      <i style={{height: '10px'}} />
                      <i style={{height: '16px'}} />
                      <i style={{height: '20px'}} />
                      <i style={{height: '26px'}} />
                    </div>
                  </div>
                </div>
              </div>
              <h3>Pembuatan Website</h3>
              <p>Company profile, landing page, e-commerce, sampai portal khusus — cepat dibuka, enak di HP, dan siap ditemukan di Google.</p>
              <div className="tag-wrap">
                <span className="tag">Company Profile · E-Commerce · Landing Page</span>
              </div>
            </article>
            <article className="svc b">
              <div className="lk-flex" aria-hidden="true">
                <div className="mk st mk-bars">
                  <h6>PENGGUNA AKTIF</h6>
                  <div className="bars">
                    <div>
                      <i style={{height: '52px'}} />
                      <span>Sen</span>
                    </div>
                    <div>
                      <i style={{height: '74px'}} />
                      <span>Sel</span>
                    </div>
                    <div>
                      <i style={{height: '60px'}} />
                      <span>Rab</span>
                    </div>
                  </div>
                </div>
                <div className="mk st mk-sched">
                  <h6>JADWAL RILIS MINGGU INI</h6>
                  <div className="sched-row">
                    <span className="dnum">15</span>
                    <div>
                      <b>Rilis versi beta ke penguji</b>
                      <span className="tm">09:00 - 10:00</span>
                    </div>
                  </div>
                  <div className="sched-row">
                    <span className="dnum">16</span>
                    <div>
                      <b>Sesi uji coba pengguna</b>
                      <span className="tm">13:00 - 14:30</span>
                    </div>
                  </div>
                  <div className="sched-row">
                    <span className="dnum">17</span>
                    <div>
                      <b>Publikasi ke Play Store &amp; App Store</b>
                      <span className="tm">15:00 - 16:00</span>
                    </div>
                  </div>
                </div>
                <div className="mk st mk-ring">
                  <h6>PROGRES RILIS</h6>
                  <svg width="76" height="76" viewBox="0 0 80 80">
                    <circle cx="40" cy="40" r="33" fill="none" stroke="#f3e9d7" strokeWidth="9" />
                    <circle cx="40" cy="40" r="33" fill="none" stroke="#f5a623" strokeWidth="9" strokeLinecap="round" strokeDasharray="207" strokeDashoffset="52" transform="rotate(-90 40 40)" />
                    <text x="40" y="45" textAnchor="middle" fontSize="15" fontWeight="700" fill="#121314">75%</text>
                  </svg>
                </div>
              </div>
              <h3>Pembuatan Aplikasi</h3>
              <p>Aplikasi web dan mobile (Android &amp; iOS) untuk operasional internal maupun layanan pelanggan — dibangun bertahap mengikuti prioritas bisnis.</p>
              <div className="tag-wrap">
                <span className="tag">Web App · Android · iOS</span>
              </div>
            </article>
            <article className="svc c">
              <div>
                <span className="chev">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 5l6 7-6 7M12 5l6 7-6 7" />
                  </svg>
                </span>
                <h3 style={{marginTop: '0'}}>CRM — Customer Relationship Management</h3>
                <p>Sistem pengelolaan pelanggan: pipeline sales, follow-up otomatis, dan laporan penjualan — supaya tidak ada calon pelanggan yang terlewat. Semua aktivitas tim terlihat dari satu pandangan menyeluruh.</p>
                <div className="tag-wrap">
                  <span className="tag">Pipeline Sales · Follow-up · Laporan</span>
                </div>
              </div>
              <div className="lk-tall" aria-hidden="true">
                <div className="mk mk-timeline">
                  <div className="tl-head">
                    <span>Pipeline penjualan</span>
                    <span className="tl-avs">
                      <i style={{background: '#ff9f43'}}>RW</i>
                      <i style={{background: '#54a0ff'}}>BP</i>
                      <i style={{background: '#a259ff'}}>DS</i>
                    </span>
                  </div>
                  <div className="tl-ruler">
                    <span>09:00</span>
                    <span>11:00</span>
                    <span>13:00</span>
                    <span>15:00</span>
                    <span>17:00</span>
                  </div>
                  <div className="tl-bar" style={{background: '#ff8a3c', width: '62%'}}>Leads baru masuk</div>
                  <div className="tl-bar" style={{background: '#1877f2', width: '48%', marginLeft: '34%'}}>Deal closing</div>
                  <div className="tl-bar" style={{background: '#0db894', width: '38%', marginLeft: '12%'}}>Follow-up otomatis</div>
                </div>
                <div className="mk mk-board">
                  <div className="board-cols">
                    <div>
                      <h6>PERLU DITINDAKLANJUTI · 4</h6>
                      <div className="bcard">
                        <span className="chip" style={{background: '#e4f0ff', color: '#1877f2'}}>Prioritas</span>
                        <br />
                        Follow-up leads kampanye
                      </div>
                      <div className="bcard">
                        <span className="chip" style={{background: '#f3e8ff', color: '#7c3aed'}}>Sales</span>
                        <br />
                        Kirim penawaran paket B
                      </div>
                    </div>
                    <div>
                      <h6>SELESAI · 2</h6>
                      <div className="bcard">
                        <span className="chip" style={{background: '#e6f7f1', color: '#0a8a68'}}>Closing</span>
                        <br />
                        Deal PT Maju Bersama
                      </div>
                      <div className="bcard">
                        <span className="chip" style={{background: '#fff3d6', color: '#a86e00'}}>Retensi</span>
                        <br />
                        Renewal kontrak tahunan
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
            <article className="svc d">
              <div className="lk-tabs" aria-hidden="true">
                <span className="mk-tab" style={{left: '2px', top: '30px', transform: 'rotate(-6deg)'}}>Tema</span>
                <span className="mk-tab" style={{right: '2px', top: '22px', transform: 'rotate(6deg)'}}>Tata Letak</span>
                <span className="mk-tab" style={{left: '50%', top: '0', transform: 'translateX(-50%)'}}>Komponen</span>
                <div className="mk-yellow">
                  <b>Aa</b>
                  <div className="swatches">
                    <i style={{background: '#1877f2'}} />
                    <i style={{background: '#18c6e7'}} />
                    <i style={{background: '#121314'}} />
                    <i style={{background: '#ffffff'}} />
                  </div>
                </div>
                <span className="mk-tab" style={{left: '6px', bottom: '4px', transform: 'rotate(-4deg)'}}>Wireframe</span>
                <span className="mk-tab" style={{right: '6px', bottom: '12px', transform: 'rotate(5deg)'}}>Prototipe</span>
              </div>
              <h3>Desain UI/UX</h3>
              <p>Riset pengguna, wireframe, sampai desain antarmuka final yang rapi dan mudah dipakai — fondasi sebelum website atau aplikasi dibangun.</p>
              <div className="svc-pills" style={{justifyContent: 'center'}}>
                <span>Riset Pengguna</span>
                <span>User Flow</span>
                <span>Design System</span>
                <span>Uji Usability</span>
                <span>Handoff Developer</span>
              </div>
              <div className="wf" aria-hidden="true">
                <div className="wf-grid">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            </article>
            <article className="svc e">
              <div className="lk-vis" aria-hidden="true">
                <div className="mk mk-editor">
                  <h6>KELOLA KONTEN</h6>
                  <div className="mk-row">
                    <span style={{fontWeight: '600'}}>Artikel: Promo Akhir Tahun</span>
                    <span className="status" style={{background: '#e6f7f1', color: '#0a8a68'}}>Terbit</span>
                  </div>
                  <div className="mk-row">
                    <span>Produk: Paket Bundel Hemat</span>
                    <span className="status" style={{background: '#e4f0ff', color: '#1877f2'}}>Terjadwal</span>
                  </div>
                  <div className="mk-row">
                    <span>Halaman: Tentang Kami</span>
                    <span className="status" style={{background: '#f1f1f1', color: '#888'}}>Draf</span>
                  </div>
                  <div className="mk-row">
                    <span>Artikel: Tips Memilih Vendor</span>
                    <span className="status" style={{background: '#e6f7f1', color: '#0a8a68'}}>Terbit</span>
                  </div>
                </div>
                <div className="mk mk-media">
                  <h6>GALERI &amp; MEDIA</h6>
                  <div className="media-grid">
                    <i style={{background: '#bcd9ff'}} />
                    <i style={{background: '#ffe1a8'}} />
                    <i style={{background: '#c9f0e2'}} />
                    <i style={{background: '#ffd3dd'}} />
                    <i style={{background: '#e3dcff'}} />
                    <i style={{background: '#d7ecff'}} />
                  </div>
                  <div className="mk-row" style={{marginTop: '8px'}}>
                    <span style={{fontSize: '10px', color: '#888'}}>128 file media</span>
                    <small>2,4 GB</small>
                  </div>
                </div>
                <div className="mk mk-roles">
                  <h6>HAK AKSES</h6>
                  <div className="role-row">
                    <span className="av" style={{background: '#1877f2'}}>AD</span>
                    Admin
                    <small>Semua akses</small>
                  </div>
                  <div className="role-row">
                    <span className="av" style={{background: '#0db894'}}>ED</span>
                    Editor
                    <small>Konten &amp; halaman</small>
                  </div>
                  <div className="role-row">
                    <span className="av" style={{background: '#f5a623'}}>PN</span>
                    Penulis
                    <small>Draf artikel</small>
                  </div>
                </div>
                <span className="mk-chip">
                  <span style={{color: '#0db894'}}>✎</span>
                  Update sendiri, tanpa coding
                </span>
              </div>
              <h3>CMS — Content Management System</h3>
              <p>Website yang bisa Anda update sendiri tanpa coding: artikel, produk, dan halaman — berbasis WordPress atau CMS custom sesuai kebutuhan.</p>
              <div className="tag-wrap">
                <span className="tag">WordPress · CMS Custom · Pelatihan Admin</span>
              </div>
              <div className="svc-pills" style={{justifyContent: 'center'}}>
                <span>Backup Otomatis</span>
                <span>Multi-User</span>
                <span>Statistik Pengunjung</span>
                <span>SEO Bawaan</span>
              </div>
            </article>
            <article className="svc f">
              <span className="chev">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5l6 7-6 7M12 5l6 7-6 7" />
                </svg>
              </span>
              <h3 style={{marginTop: '0'}}>Butuh yang lain?</h3>
              <p>Sistem informasi custom, integrasi API &amp; payment gateway, automation, sampai maintenance dan pengembangan lanjutan — ceritakan kebutuhan Anda, kami bantu petakan solusinya.</p>
              <div className="svc-pills">
                <span>Sistem Informasi</span>
                <span>Integrasi API</span>
                <span>Payment Gateway</span>
                <span>Automation</span>
                <span>Maintenance</span>
              </div>
              <div className="mk st mk-ticket" aria-hidden="true">
                <h6>CONTOH PERMINTAAN YANG MASUK</h6>
                <div className="mk-row">
                  <span style={{fontWeight: '600'}}>Sistem absensi &amp; payroll karyawan</span>
                  <span className="status" style={{background: '#e6f7f1', color: '#0a8a68'}}>Selesai</span>
                </div>
                <div className="mk-row">
                  <span>Integrasi WhatsApp API untuk notifikasi order</span>
                  <span className="status" style={{background: '#e4f0ff', color: '#1877f2'}}>Berjalan</span>
                </div>
                <div className="mk-row">
                  <span>Dashboard monitoring stok gudang</span>
                  <span className="status" style={{background: '#fff3d6', color: '#a86e00'}}>Dipetakan</span>
                </div>
              </div>
            </article>
          </div>
          <p className="svc-more">dan masih banyak kemampuan lainnya…</p>
        </div>
      </section>
      <section id="teknologi">
        <div className="container center">
          <span className="eyebrow">Teknologi</span>
          <h2 style={{marginTop: '22px'}}>
            Teknologi yang kami
            <br />
            pakai setiap hari
          </h2>
        </div>
        <div className="stack-stage">
          <div className="stack-hub" aria-hidden="true">
            <span className="mark lg">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3.5 21 20.5h-3.6L12 9.4 6.6 20.5H3Z" fill="#fff" />
                <circle cx="12" cy="16.6" r="1.8" fill="#fff" />
              </svg>
            </span>
          </div>
          <svg className="stack-lines" viewBox="0 0 1200 88" preserveAspectRatio="none" aria-hidden="true">
            <path d="M150 0v88M450 0v88M750 0v88M1050 0v88" stroke="#e9e9e9" strokeWidth="1" fill="none" />
          </svg>
          <span className="stack-node" style={{left: '12.5%'}} aria-hidden="true" />
          <span className="stack-node" style={{left: '37.5%'}} aria-hidden="true" />
          <span className="stack-node" style={{left: '62.5%'}} aria-hidden="true" />
          <span className="stack-node" style={{left: '87.5%'}} aria-hidden="true" />
          <div className="stack-marquee" role="list" aria-label="Stack teknologi yang digunakan Agency Creative">
            <div className="marquee-row" data-dir="1">
              <div className="marquee-track">
                <div className="marquee-set">
                  <div className="stack-tile" role="listitem" aria-label="HTML5" title="HTML5">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M10 3h28l-2.6 33.4L24 41l-11.4-4.6z" fill="#E34F26" />
                      <path d="M24 6.4v31l8.8-3L34.9 6.4z" fill="#F16529" />
                      <text x="24" y="30" textAnchor="middle" fontFamily="Arial,sans-serif" fontSize="17" fontWeight="700" fill="#fff">5</text>
                    </svg>
                  </div>
                  <div className="stack-tile" role="listitem" aria-label="CSS3" title="CSS3">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M10 3h28l-2.6 33.4L24 41l-11.4-4.6z" fill="#1572B6" />
                      <path d="M24 6.4v31l8.8-3L34.9 6.4z" fill="#33A9DC" />
                      <text x="24" y="30" textAnchor="middle" fontFamily="Arial,sans-serif" fontSize="17" fontWeight="700" fill="#fff">3</text>
                    </svg>
                  </div>
                  <div className="stack-tile" role="listitem" aria-label="JavaScript" title="JavaScript">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <rect width="48" height="48" fill="#F7DF1E" />
                      <text x="44" y="41" textAnchor="end" fontFamily="Arial,sans-serif" fontSize="19" fontWeight="700" fill="#000">JS</text>
                    </svg>
                  </div>
                  <div className="stack-tile" role="listitem" aria-label="TypeScript" title="TypeScript">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <rect width="48" height="48" rx="4" fill="#3178C6" />
                      <text x="44" y="41" textAnchor="end" fontFamily="Arial,sans-serif" fontSize="19" fontWeight="700" fill="#fff">TS</text>
                    </svg>
                  </div>
                  <div className="stack-tile" role="listitem" aria-label="React" title="React">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <circle cx="24" cy="24" r="3.4" fill="#61DAFB" />
                      <g fill="none" stroke="#61DAFB" strokeWidth="2">
                        <ellipse cx="24" cy="24" rx="16.5" ry="6.2" />
                        <ellipse cx="24" cy="24" rx="16.5" ry="6.2" transform="rotate(60 24 24)" />
                        <ellipse cx="24" cy="24" rx="16.5" ry="6.2" transform="rotate(120 24 24)" />
                      </g>
                    </svg>
                  </div>
                  <div className="stack-tile" role="listitem" aria-label="Next.js" title="Next.js">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <circle cx="24" cy="24" r="21" fill="#000" />
                      <path d="M17.5 33.5v-19L31 33.5v-19" stroke="#fff" strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="stack-tile" role="listitem" aria-label="Tailwind CSS" title="Tailwind CSS">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <path fill="#38BDF8" d="M24.6 13.4C22.7 9.3 19.3 7.2 14.4 7.2c2.7 1.8 4.1 4.1 5 7 1.6-2.6 3.7-3.9 7-3.9 1.9 4.1 5.3 6.2 10.2 6.2-2.7-1.8-4.1-4.1-5-7-1.6 2.6-3.7 3.9-7 3.9zM34.2 27.4c-1.9-4.1-5.3-6.2-10.2-6.2 2.7 1.8 4.1 4.1 5 7 1.6-2.6 3.7-3.9 7-3.9 1.9 4.1 5.3 6.2 10.2 6.2-2.7-1.8-4.1-4.1-5-7-1.6 2.6-3.7 3.9-7 3.9z" />
                    </svg>
                  </div>
                </div>
                <div className="marquee-set" aria-hidden="true">
                  <div className="stack-tile" aria-label="HTML5" title="HTML5">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M10 3h28l-2.6 33.4L24 41l-11.4-4.6z" fill="#E34F26" />
                      <path d="M24 6.4v31l8.8-3L34.9 6.4z" fill="#F16529" />
                      <text x="24" y="30" textAnchor="middle" fontFamily="Arial,sans-serif" fontSize="17" fontWeight="700" fill="#fff">5</text>
                    </svg>
                  </div>
                  <div className="stack-tile" aria-label="CSS3" title="CSS3">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M10 3h28l-2.6 33.4L24 41l-11.4-4.6z" fill="#1572B6" />
                      <path d="M24 6.4v31l8.8-3L34.9 6.4z" fill="#33A9DC" />
                      <text x="24" y="30" textAnchor="middle" fontFamily="Arial,sans-serif" fontSize="17" fontWeight="700" fill="#fff">3</text>
                    </svg>
                  </div>
                  <div className="stack-tile" aria-label="JavaScript" title="JavaScript">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <rect width="48" height="48" fill="#F7DF1E" />
                      <text x="44" y="41" textAnchor="end" fontFamily="Arial,sans-serif" fontSize="19" fontWeight="700" fill="#000">JS</text>
                    </svg>
                  </div>
                  <div className="stack-tile" aria-label="TypeScript" title="TypeScript">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <rect width="48" height="48" rx="4" fill="#3178C6" />
                      <text x="44" y="41" textAnchor="end" fontFamily="Arial,sans-serif" fontSize="19" fontWeight="700" fill="#fff">TS</text>
                    </svg>
                  </div>
                  <div className="stack-tile" aria-label="React" title="React">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <circle cx="24" cy="24" r="3.4" fill="#61DAFB" />
                      <g fill="none" stroke="#61DAFB" strokeWidth="2">
                        <ellipse cx="24" cy="24" rx="16.5" ry="6.2" />
                        <ellipse cx="24" cy="24" rx="16.5" ry="6.2" transform="rotate(60 24 24)" />
                        <ellipse cx="24" cy="24" rx="16.5" ry="6.2" transform="rotate(120 24 24)" />
                      </g>
                    </svg>
                  </div>
                  <div className="stack-tile" aria-label="Next.js" title="Next.js">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <circle cx="24" cy="24" r="21" fill="#000" />
                      <path d="M17.5 33.5v-19L31 33.5v-19" stroke="#fff" strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="stack-tile" aria-label="Tailwind CSS" title="Tailwind CSS">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <path fill="#38BDF8" d="M24.6 13.4C22.7 9.3 19.3 7.2 14.4 7.2c2.7 1.8 4.1 4.1 5 7 1.6-2.6 3.7-3.9 7-3.9 1.9 4.1 5.3 6.2 10.2 6.2-2.7-1.8-4.1-4.1-5-7-1.6 2.6-3.7 3.9-7 3.9zM34.2 27.4c-1.9-4.1-5.3-6.2-10.2-6.2 2.7 1.8 4.1 4.1 5 7 1.6-2.6 3.7-3.9 7-3.9 1.9 4.1 5.3 6.2 10.2 6.2-2.7-1.8-4.1-4.1-5-7-1.6 2.6-3.7 3.9-7 3.9z" />
                    </svg>
                  </div>
                </div>
                <div className="marquee-set" aria-hidden="true">
                  <div className="stack-tile" aria-label="HTML5" title="HTML5">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M10 3h28l-2.6 33.4L24 41l-11.4-4.6z" fill="#E34F26" />
                      <path d="M24 6.4v31l8.8-3L34.9 6.4z" fill="#F16529" />
                      <text x="24" y="30" textAnchor="middle" fontFamily="Arial,sans-serif" fontSize="17" fontWeight="700" fill="#fff">5</text>
                    </svg>
                  </div>
                  <div className="stack-tile" aria-label="CSS3" title="CSS3">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M10 3h28l-2.6 33.4L24 41l-11.4-4.6z" fill="#1572B6" />
                      <path d="M24 6.4v31l8.8-3L34.9 6.4z" fill="#33A9DC" />
                      <text x="24" y="30" textAnchor="middle" fontFamily="Arial,sans-serif" fontSize="17" fontWeight="700" fill="#fff">3</text>
                    </svg>
                  </div>
                  <div className="stack-tile" aria-label="JavaScript" title="JavaScript">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <rect width="48" height="48" fill="#F7DF1E" />
                      <text x="44" y="41" textAnchor="end" fontFamily="Arial,sans-serif" fontSize="19" fontWeight="700" fill="#000">JS</text>
                    </svg>
                  </div>
                  <div className="stack-tile" aria-label="TypeScript" title="TypeScript">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <rect width="48" height="48" rx="4" fill="#3178C6" />
                      <text x="44" y="41" textAnchor="end" fontFamily="Arial,sans-serif" fontSize="19" fontWeight="700" fill="#fff">TS</text>
                    </svg>
                  </div>
                  <div className="stack-tile" aria-label="React" title="React">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <circle cx="24" cy="24" r="3.4" fill="#61DAFB" />
                      <g fill="none" stroke="#61DAFB" strokeWidth="2">
                        <ellipse cx="24" cy="24" rx="16.5" ry="6.2" />
                        <ellipse cx="24" cy="24" rx="16.5" ry="6.2" transform="rotate(60 24 24)" />
                        <ellipse cx="24" cy="24" rx="16.5" ry="6.2" transform="rotate(120 24 24)" />
                      </g>
                    </svg>
                  </div>
                  <div className="stack-tile" aria-label="Next.js" title="Next.js">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <circle cx="24" cy="24" r="21" fill="#000" />
                      <path d="M17.5 33.5v-19L31 33.5v-19" stroke="#fff" strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="stack-tile" aria-label="Tailwind CSS" title="Tailwind CSS">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <path fill="#38BDF8" d="M24.6 13.4C22.7 9.3 19.3 7.2 14.4 7.2c2.7 1.8 4.1 4.1 5 7 1.6-2.6 3.7-3.9 7-3.9 1.9 4.1 5.3 6.2 10.2 6.2-2.7-1.8-4.1-4.1-5-7-1.6 2.6-3.7 3.9-7 3.9zM34.2 27.4c-1.9-4.1-5.3-6.2-10.2-6.2 2.7 1.8 4.1 4.1 5 7 1.6-2.6 3.7-3.9 7-3.9 1.9 4.1 5.3 6.2 10.2 6.2-2.7-1.8-4.1-4.1-5-7-1.6 2.6-3.7 3.9-7 3.9z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div className="marquee-row" data-dir="-1">
              <div className="marquee-track">
                <div className="marquee-set">
                  <div className="stack-tile" role="listitem" aria-label="Vite" title="Vite">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <defs>
                        <linearGradient id="viteg" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0" stopColor="#BD34FE" />
                          <stop offset="1" stopColor="#FFD62E" />
                        </linearGradient>
                      </defs>
                      <path d="M27.5 3L8 27.5h9.5L13.5 45 40.5 19H30z" fill="url(#viteg)" />
                    </svg>
                  </div>
                  <div className="stack-tile" role="listitem" aria-label="Astro" title="Astro">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M24 4.5L35.5 36h-6.6L24 19.5 19.1 36h-6.6z" fill="#17191E" />
                      <path d="M24 29.5c2 2.4 3 4.5 3 6.7a3 3 0 1 1-6 0c0-2.2 1-4.3 3-6.7z" fill="#FF5D01" />
                    </svg>
                  </div>
                  <div className="stack-tile" role="listitem" aria-label="PHP" title="PHP">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <ellipse cx="24" cy="24" rx="22" ry="13.5" fill="#777BB4" />
                      <text x="24" y="29.5" textAnchor="middle" fontFamily="Arial,sans-serif" fontSize="13" fontWeight="700" fontStyle="italic" fill="#fff">php</text>
                    </svg>
                  </div>
                  <div className="stack-tile" role="listitem" aria-label="WordPress" title="WordPress">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <circle cx="24" cy="24" r="21" fill="#21759B" />
                      <text x="24" y="32.5" textAnchor="middle" fontFamily="Georgia,serif" fontSize="23" fill="#fff">W</text>
                    </svg>
                  </div>
                  <div className="stack-tile" role="listitem" aria-label="Node.js" title="Node.js">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M24 3l18.2 10.5v21L24 45 5.8 34.5v-21z" fill="#339933" />
                      <text x="24" y="29" textAnchor="middle" fontFamily="Arial,sans-serif" fontSize="11" fontWeight="700" fill="#fff">JS</text>
                    </svg>
                  </div>
                  <div className="stack-tile" role="listitem" aria-label="Git" title="Git">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <rect x="12" y="12" width="24" height="24" rx="4" transform="rotate(45 24 24)" fill="#F05033" />
                      <path d="M24 15v9.5l6.5 6.5" stroke="#fff" strokeWidth="2.4" fill="none" />
                      <circle cx="24" cy="15" r="2.7" fill="#fff" />
                      <circle cx="30.5" cy="31" r="2.7" fill="#fff" />
                    </svg>
                  </div>
                  <div className="stack-tile" role="listitem" aria-label="Figma" title="Figma">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M14 4h10v10H14z" fill="#FF7262" />
                      <path d="M24 4h4.5a5 5 0 0 1 0 10H24z" fill="#F24E1E" />
                      <path d="M14 14h10v10H14z" fill="#A259FF" />
                      <circle cx="29" cy="19" r="5" fill="#1ABCFE" />
                      <path d="M19 24a5 5 0 0 1 5 5c0 2.8-2.2 5-5 5s-5-2.2-5-5v-5z" fill="#0ACF83" />
                    </svg>
                  </div>
                </div>
                <div className="marquee-set" aria-hidden="true">
                  <div className="stack-tile" aria-label="Vite" title="Vite">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <defs>
                        <linearGradient id="viteg2" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0" stopColor="#BD34FE" />
                          <stop offset="1" stopColor="#FFD62E" />
                        </linearGradient>
                      </defs>
                      <path d="M27.5 3L8 27.5h9.5L13.5 45 40.5 19H30z" fill="url(#viteg2)" />
                    </svg>
                  </div>
                  <div className="stack-tile" aria-label="Astro" title="Astro">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M24 4.5L35.5 36h-6.6L24 19.5 19.1 36h-6.6z" fill="#17191E" />
                      <path d="M24 29.5c2 2.4 3 4.5 3 6.7a3 3 0 1 1-6 0c0-2.2 1-4.3 3-6.7z" fill="#FF5D01" />
                    </svg>
                  </div>
                  <div className="stack-tile" aria-label="PHP" title="PHP">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <ellipse cx="24" cy="24" rx="22" ry="13.5" fill="#777BB4" />
                      <text x="24" y="29.5" textAnchor="middle" fontFamily="Arial,sans-serif" fontSize="13" fontWeight="700" fontStyle="italic" fill="#fff">php</text>
                    </svg>
                  </div>
                  <div className="stack-tile" aria-label="WordPress" title="WordPress">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <circle cx="24" cy="24" r="21" fill="#21759B" />
                      <text x="24" y="32.5" textAnchor="middle" fontFamily="Georgia,serif" fontSize="23" fill="#fff">W</text>
                    </svg>
                  </div>
                  <div className="stack-tile" aria-label="Node.js" title="Node.js">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M24 3l18.2 10.5v21L24 45 5.8 34.5v-21z" fill="#339933" />
                      <text x="24" y="29" textAnchor="middle" fontFamily="Arial,sans-serif" fontSize="11" fontWeight="700" fill="#fff">JS</text>
                    </svg>
                  </div>
                  <div className="stack-tile" aria-label="Git" title="Git">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <rect x="12" y="12" width="24" height="24" rx="4" transform="rotate(45 24 24)" fill="#F05033" />
                      <path d="M24 15v9.5l6.5 6.5" stroke="#fff" strokeWidth="2.4" fill="none" />
                      <circle cx="24" cy="15" r="2.7" fill="#fff" />
                      <circle cx="30.5" cy="31" r="2.7" fill="#fff" />
                    </svg>
                  </div>
                  <div className="stack-tile" aria-label="Figma" title="Figma">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M14 4h10v10H14z" fill="#FF7262" />
                      <path d="M24 4h4.5a5 5 0 0 1 0 10H24z" fill="#F24E1E" />
                      <path d="M14 14h10v10H14z" fill="#A259FF" />
                      <circle cx="29" cy="19" r="5" fill="#1ABCFE" />
                      <path d="M19 24a5 5 0 0 1 5 5c0 2.8-2.2 5-5 5s-5-2.2-5-5v-5z" fill="#0ACF83" />
                    </svg>
                  </div>
                </div>
                <div className="marquee-set" aria-hidden="true">
                  <div className="stack-tile" aria-label="Vite" title="Vite">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <defs>
                        <linearGradient id="viteg3" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0" stopColor="#BD34FE" />
                          <stop offset="1" stopColor="#FFD62E" />
                        </linearGradient>
                      </defs>
                      <path d="M27.5 3L8 27.5h9.5L13.5 45 40.5 19H30z" fill="url(#viteg3)" />
                    </svg>
                  </div>
                  <div className="stack-tile" aria-label="Astro" title="Astro">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M24 4.5L35.5 36h-6.6L24 19.5 19.1 36h-6.6z" fill="#17191E" />
                      <path d="M24 29.5c2 2.4 3 4.5 3 6.7a3 3 0 1 1-6 0c0-2.2 1-4.3 3-6.7z" fill="#FF5D01" />
                    </svg>
                  </div>
                  <div className="stack-tile" aria-label="PHP" title="PHP">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <ellipse cx="24" cy="24" rx="22" ry="13.5" fill="#777BB4" />
                      <text x="24" y="29.5" textAnchor="middle" fontFamily="Arial,sans-serif" fontSize="13" fontWeight="700" fontStyle="italic" fill="#fff">php</text>
                    </svg>
                  </div>
                  <div className="stack-tile" aria-label="WordPress" title="WordPress">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <circle cx="24" cy="24" r="21" fill="#21759B" />
                      <text x="24" y="32.5" textAnchor="middle" fontFamily="Georgia,serif" fontSize="23" fill="#fff">W</text>
                    </svg>
                  </div>
                  <div className="stack-tile" aria-label="Node.js" title="Node.js">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M24 3l18.2 10.5v21L24 45 5.8 34.5v-21z" fill="#339933" />
                      <text x="24" y="29" textAnchor="middle" fontFamily="Arial,sans-serif" fontSize="11" fontWeight="700" fill="#fff">JS</text>
                    </svg>
                  </div>
                  <div className="stack-tile" aria-label="Git" title="Git">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <rect x="12" y="12" width="24" height="24" rx="4" transform="rotate(45 24 24)" fill="#F05033" />
                      <path d="M24 15v9.5l6.5 6.5" stroke="#fff" strokeWidth="2.4" fill="none" />
                      <circle cx="24" cy="15" r="2.7" fill="#fff" />
                      <circle cx="30.5" cy="31" r="2.7" fill="#fff" />
                    </svg>
                  </div>
                  <div className="stack-tile" aria-label="Figma" title="Figma">
                    <svg viewBox="0 0 48 48" aria-hidden="true">
                      <path d="M14 4h10v10H14z" fill="#FF7262" />
                      <path d="M24 4h4.5a5 5 0 0 1 0 10H24z" fill="#F24E1E" />
                      <path d="M14 14h10v10H14z" fill="#A259FF" />
                      <circle cx="29" cy="19" r="5" fill="#1ABCFE" />
                      <path d="M19 24a5 5 0 0 1 5 5c0 2.8-2.2 5-5 5s-5-2.2-5-5v-5z" fill="#0ACF83" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="portfolio">
        <div className="container center">
          <span className="eyebrow">Portfolio</span>
          <h2 style={{marginTop: '22px'}}>
            Karya yang sudah
            <br />
            kami selesaikan
          </h2>
          <p className="sub">Pilihan karya pilihan — platform AI, dashboard marketing, website logistik, tool peningkat konversi, sampai platform keuangan dan fintech.</p>
          <div className="pf-grid">
            <article className="pf-card">
              <div className="pf-media">
                <img src="/portfolio-omniagent.png" alt="Landing page OmniAgent — platform AI untuk kreator konten dengan headline More content, Less Busywork" loading="lazy" />
              </div>
              <div className="pf-body">
                <span className="pf-cat">Website · AI Platform</span>
                <h3>OmniAgent — Platform Konten AI</h3>
                <p>Landing page platform AI untuk kreator konten: headline besar “More content, Less Busywork” dikelilingi kartu video kreator yang melayang di tiap sudut.</p>
                <div className="pf-tags">
                  <span>Landing Page</span>
                  <span>AI Platform</span>
                  <span>UI Design</span>
                </div>
              </div>
            </article>
            <article className="pf-card">
              <div className="pf-media">
                <img src="/portfolio-sodara.png" alt="Landing page Sodara — tool social media marketing dengan mockup HP dan panel insight audiens" loading="lazy" />
              </div>
              <div className="pf-body">
                <span className="pf-cat">Dashboard · Social Media</span>
                <h3>Sodara — Social Media Marketing</h3>
                <p>Website tool social media marketing dengan preview konten di mockup HP, panel insight audiens, dan data performa untuk pengambilan keputusan.</p>
                <div className="pf-tags">
                  <span>Web App</span>
                  <span>Analytics</span>
                  <span>Dashboard</span>
                </div>
              </div>
            </article>
            <article className="pf-card">
              <div className="pf-media">
                <img src="/portfolio-cargowave.png" alt="Website CargoWave — perusahaan logistik dengan foto kapal kontainer di lautan biru" loading="lazy" />
              </div>
              <div className="pf-body">
                <span className="pf-cat">Website · Logistik</span>
                <h3>CargoWave — Logistik &amp; Pengiriman</h3>
                <p>Website perusahaan logistik dengan foto kapal kontainer full-screen, headline “Fast Delivery. Trusted Service. Smart Pricing.”, dan CTA pemesanan shipment.</p>
                <div className="pf-tags">
                  <span>Company Profile</span>
                  <span>Logistik</span>
                  <span>Landing Page</span>
                </div>
              </div>
            </article>
            <article className="pf-card">
              <div className="pf-media">
                <img src="/portfolio-twinkle.png" alt="Landing page Twinkle.ai — AI sales agent dengan mockup aplikasi mobile dan metrik engagement 40,7%" loading="lazy" />
              </div>
              <div className="pf-body">
                <span className="pf-cat">Aplikasi · AI Sales</span>
                <h3>Twinkle.ai — AI Sales Agent</h3>
                <p>Landing page AI sales agent dengan mockup aplikasi mobile di tengah, kartu metrik engagement, dan preview produk untuk mendorong konversi percakapan jadi penjualan.</p>
                <div className="pf-tags">
                  <span>AI Sales</span>
                  <span>Mobile App</span>
                  <span>Conversion</span>
                </div>
              </div>
            </article>
            <article className="pf-card">
              <div className="pf-media">
                <img src="/portfolio-pleo.png" alt="Landing page Pleo — platform manajemen pengeluaran berbasis AI dengan headline Spend platform that scales with you" loading="lazy" />
              </div>
              <div className="pf-body">
                <span className="pf-cat">Platform · Keuangan</span>
                <h3>Pleo — Spend Management</h3>
                <p>Landing page platform manajemen pengeluaran berbasis AI: headline besar, rating 4,9 dari 12.850 ulasan, dan visual dashboard transaksi dengan pencarian suara.</p>
                <div className="pf-tags">
                  <span>SaaS</span>
                  <span>Fintech</span>
                  <span>AI Platform</span>
                </div>
              </div>
            </article>
            <article className="pf-card">
              <div className="pf-media">
                <img src="/portfolio-bigpay.png" alt="Landing page BigPay — aplikasi keuangan dengan kartu debit biru dan headline BigPay gives control of your money" loading="lazy" />
              </div>
              <div className="pf-body">
                <span className="pf-cat">Aplikasi · Fintech</span>
                <h3>BigPay — Kontrol Keuangan</h3>
                <p>Landing page aplikasi keuangan dengan visual kartu debit sebagai hero, klaim 5 juta pengguna, dan headline “BigPay gives control of your money” yang tegas.</p>
                <div className="pf-tags">
                  <span>Fintech</span>
                  <span>Mobile App</span>
                  <span>Landing Page</span>
                </div>
              </div>
            </article>
          </div>
          <p className="pf-more">
            Punya proyek dengan kebutuhan serupa?{' '}
            <a href="#konsultasi">Ceritakan ke kami →</a>
          </p>
        </div>
      </section>
      <section id="paket" style={{paddingTop: '20px'}}>
        <div className="container center">
          <span className="eyebrow">Paket Layanan</span>
          <h2 style={{marginTop: '20px'}}>Paket sesuai skala bisnis</h2>
          <p className="sub">Titik awal yang jelas untuk mulai. Kebutuhan di luar paket? Semua bisa disesuaikan setelah sesi konsultasi.</p>
          <div className="price-grid" id="priceGrid" />
          <p className="price-note">Harga adalah estimasi awal (starting point) — penawaran final disusun setelah konsultasi dan pemetaan kebutuhan. Tersedia skema pembayaran bertahap mengikuti milestone proyek.</p>
        </div>
      </section>
      <div className="cta-outer" id="konsultasi">
        <div className="cta">
          <span className="pill dark">Konsultasi Gratis</span>
          <h2 style={{marginTop: '22px'}}>
            Ceritakan kebutuhan
            <br />
            digital bisnis Anda.
          </h2>
          <p>Tinggalkan email Anda, tim Agency Creative akan menghubungi untuk sesi konsultasi dan pemetaan solusi — tanpa komitmen.</p>
          <form id="ctaForm" noValidate>
            <label htmlFor="email" style={{position: 'absolute', left: '-9999px'}}>Email bisnis</label>
            <input id="email" type="email" placeholder="Masukkan email bisnis Anda" autoComplete="email" required />
            <button className="btn blue" type="submit" style={{padding: '14px 22px'}}>Minta Konsultasi ↗</button>
          </form>
          <div className="form-msg" id="formMsg" role="status" />
          <small>Respon maksimal 1×24 jam kerja · Konsultasi awal tanpa biaya</small>
        </div>
      </div>
    </main>
    <footer>
      <div className="foot-grid">
        <div>
          <a className="logo" href="#top">
            <span className="mark">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3.5 21 20.5h-3.6L12 9.4 6.6 20.5H3Z" fill="#fff" />
                <circle cx="12" cy="16.6" r="1.8" fill="#fff" />
              </svg>
            </span>
            <span>
              Agency Creative
              <small>Digital Agency · IT Solutions</small>
            </span>
          </a>
          <h4>Website, aplikasi &amp; sistem yang bekerja untuk bisnis Anda.</h4>
        </div>
        <div>
          <h5>Layanan</h5>
          <a href="#layanan">Pembuatan Website</a>
          <a href="#layanan">Pembuatan Aplikasi</a>
          <a href="#layanan">CRM</a>
          <a href="#layanan">CMS</a>
          <a href="#layanan">Desain UI/UX</a>
        </div>
        <div>
          <h5>Agency</h5>
          <a href="#keunggulan">Keunggulan</a>
          <a href="#cara-kerja">Cara Kerja</a>
          <a href="#teknologi">Teknologi</a>
          <a href="#paket">Paket Layanan</a>
        </div>
        <div>
          <h5>Mulai</h5>
          <a href="#konsultasi">Konsultasi Gratis</a>
          <a href="#konsultasi">Mulai Proyek</a>
          <a href="#paket">Skema Pembayaran</a>
          <a href="#top">Hubungi Kami</a>
        </div>
      </div>
      <div className="foot-bottom">
        <span>© 2026 Agency Creative. All rights reserved.</span>
        <div>
          <a href="#top">Kebijakan Privasi</a>
          <a href="#top">Syarat &amp; Ketentuan</a>
        </div>
      </div>
    </footer>
  </div>
    </>
  );
}
