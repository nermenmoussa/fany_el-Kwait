"use client";
import { useState } from "react";
import Link from "next/link";
const PHONE = "92220730";
const services = [
  { name:"اجهزة البصمة", href:"/services/fingerprint" },
  { name:"انتركم", href:"/services/intercom" },
  { name:"بدالة باناسونيك", href:"/services/pbx" },
  { name:"سماعات سقف", href:"/services/sound-system" },
  { name:"كاميرات مراقبة", href:"/services/cameras" },
  { name:"قفل ذكي", href:"/services/smart-lock" },
  { name:"كاميرات WiFi", href:"/services/wifi-cameras" },
  { name:"تليفون ارضي", href:"/services/landline" },
  { name:"شبكات انترنت", href:"/services/internet" },
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link href="/" className="navbar-logo">
          <div className="logo-icon">FK</div>
          <div>
            <div className="logo-text-brand">فني الكويت</div>
            
          </div>
        </Link>
        <nav>
          <ul className="navbar-nav">
            <li><Link href="/">الرئيسية</Link></li>
            <li className="navbar-dropdown">
              <a href="#services">خدماتنا ▾</a>
              <div className="navbar-dropdown-menu">
                {services.map(s=><Link key={s.name} href={s.href}>{s.name}</Link>)}
              </div>
            </li>
            <li><a href="#about">من نحن</a></li>
            <li><a href="#contact">تواصل معنا</a></li>
          </ul>
        </nav>
        <div className="navbar-cta">
          <a href={`tel:${PHONE}`} className="btn-primary" style={{fontSize:"13px",padding:"10px 20px"}}>
            📞 اتصل الآن {PHONE}
          </a>
        </div>
        <button className="navbar-mobile-btn" onClick={()=>setOpen(!open)}>
          <span style={{fontSize:"22px"}}>{open?"✕":"☰"}</span>
        </button>
      </div>
      {open && (
        <div className="mobile-menu open">
          <Link href="/">الرئيسية</Link>
          {services.map(s=><Link key={s.name} href={s.href}>{s.name}</Link>)}
          <a href="#about">من نحن</a>
          <a href="#contact">تواصل معنا</a>
          <a href={`tel:${PHONE}`} className="btn-primary" style={{marginTop:"12px",justifyContent:"center",display:"flex"}}>📞 {PHONE}</a>
        </div>
      )}
    </header>
  );
}
