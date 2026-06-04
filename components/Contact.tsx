"use client";
import { useState } from "react";
const PHONE = "92220730";
const WA = `https://wa.me/965${PHONE}`;
const servicesList = ["كاميرات مراقبة","انتركم","بدالة باناسونيك","اجهزة البصمة","سماعات سقف","قفل ذكي","تليفون ارضي","شبكات انترنت"];
export default function Contact() {
  const [form, setForm] = useState({name:"",phone:"",service:"",message:""});
  const [sent, setSent] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({name:"",phone:"",service:"",message:""});
  };
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge" style={{background:"rgba(26,111,181,0.1)",color:"#1a6fb5"}}>تواصل معنا</div>
          <h2 className="section-title">احصل على عرض سعر مجاني</h2>
          <p className="section-desc">تواصل معنا الآن واحصل على استشارة مجانية</p>
        </div>
        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-info-box">
              <div className="contact-info-title">معلومات التواصل</div>
              <div className="contact-item">
                <div className="contact-item-icon" style={{background:"rgba(26,111,181,0.1)"}}>📞</div>
                <div>
                  <div className="contact-item-label">اتصل بنا</div>
                  <a href={`tel:${PHONE}`} className="contact-item-value" style={{color:"#1a6fb5"}}>{PHONE}</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon" style={{background:"rgba(37,211,102,0.1)"}}>💬</div>
                <div>
                  <div className="contact-item-label">واتساب</div>
                  <a href={WA} target="_blank" className="contact-item-value" style={{color:"#16a34a"}}>{PHONE}</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon" style={{background:"rgba(220,38,38,0.08)"}}>📍</div>
                <div>
                  <div className="contact-item-label">العنوان</div>
                  <div className="contact-item-value" style={{fontSize:"14px",fontWeight:"600",color:"#334155"}}>حولي 30006، الكويت</div>
                </div>
              </div>
            </div>
            <div className="social-box">
              <div className="social-title">تابعنا على</div>
              <div className="social-btns">
                <a href="https://www.instagram.com/homesetupkw2112/" target="_blank" className="social-btn" style={{background:"linear-gradient(135deg,#833ab4,#fd1d1d,#fcb045)"}}>📷 انستغرام</a>
                <a href="https://www.facebook.com/HomeSetupKuwait" target="_blank" className="social-btn" style={{background:"#1877f2"}}>👍 فيسبوك</a>
              </div>
            </div>
            <div className="map-box">
              <iframe src="https://maps.google.com/maps?q=Hawally,Kuwait&t=m&z=13&output=embed" loading="lazy" />
            </div>
          </div>
          <div className="contact-form-box">
            <div className="form-title">أرسل استفسارك</div>
            <div className={`form-success ${sent?"show":""}`}>✅ تم إرسال رسالتك بنجاح! سنتواصل معك قريبًا.</div>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>الاسم الكريم</label>
                  <input type="text" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="اسمك الكريم" required />
                </div>
                <div className="form-group">
                  <label>رقم الهاتف</label>
                  <input type="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="رقم هاتفك" required />
                </div>
              </div>
              <div className="form-group">
                <label>الخدمة المطلوبة</label>
                <select value={form.service} onChange={e=>setForm({...form,service:e.target.value})}>
                  <option value="">اختر الخدمة</option>
                  {servicesList.map(s=><option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>رسالتك</label>
                <textarea value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="اكتب تفاصيل طلبك هنا..." rows={4} />
              </div>
              <button type="submit" className="btn-primary" style={{width:"100%",justifyContent:"center",fontSize:"1rem",padding:"14px"}}>إرسال الطلب</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
