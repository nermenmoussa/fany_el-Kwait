const PHONE = "92220730";
const WA = `https://wa.me/965${PHONE}`;
const services = ["فني كاميرات مراقبة الكويت","فني قفل باب ذكي","فني تليفون ارضي","كاميرات واي فاي مراقبة","فني انتركم الكويت","فني سماعات سقف","فني بدالات باناسونيك","فني اجهزة البصمة","فني شبكات انترنت"];
const areas = ["الكويت العاصمة","الاحمدي","الفروانية","صباح الأحمد","مبارك الكبير","الجهراء","حولي","المطلع","السالمية"];
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <div style={{display:"flex",alignItems:"center",gap:"10px",marginBottom:"16px"}}>
            <div className="logo-icon" style={{width:"40px",height:"40px",fontSize:"13px"}}>فك</div>
            <div>
              <div className="footer-brand-tagline">فني الكويت</div>
              <div className="footer-brand-name">هوم سيتب</div>
            </div>
          </div>
          <p className="footer-desc">فني الكويت المتخصص في تركيب أنظمة الأمن والاتصالات - كاميرات مراقبة، انتركم، بدالات باناسونيك، اجهزة البصمة، قفل ذكي، سماعات سقف.</p>
          <p className="footer-license">شركة مرخصة - معتمدة من وزارة التجارة والصناعة الكويتية<br/>رقم الترخيص: ٢٠٢٦/٤٤٩٢</p>
        </div>
        <div>
          <div className="footer-heading">خدماتنا</div>
          <ul className="footer-links">
            {services.map(s=><li key={s}><a href="/services/cameras">{s}</a></li>)}
          </ul>
        </div>
        <div>
          <div className="footer-heading">مناطق الخدمة</div>
          <ul className="footer-areas">
            {areas.map(a=><li key={a}><span>📍</span>{a}</li>)}
          </ul>
        </div>
        <div>
          <div className="footer-heading">تواصل معنا</div>
          <div className="footer-contact-links">
            <a href={`tel:${PHONE}`}>📞 {PHONE}</a>
            <a href={WA} target="_blank" rel="noopener">💬 واتساب مباشر</a>
            <span style={{display:"flex",alignItems:"center",gap:"8px",fontSize:"13px",color:"#64748b"}}>📍 حولي 30006، الكويت</span>
            <a href="mailto:info@homesetupkw.com">✉️ info@homesetupkw.com</a>
          </div>
          <div className="footer-social-icons">
            <a href="https://www.instagram.com/homesetupkw2112/" target="_blank" className="footer-social-icon" style={{background:"linear-gradient(135deg,#833ab4,#fd1d1d)"}}>📷</a>
            <a href="https://www.facebook.com/HomeSetupKuwait" target="_blank" className="footer-social-icon" style={{background:"#1877f2"}}>👍</a>
            <a href={`tel:${PHONE}`} className="footer-social-icon" style={{background:"linear-gradient(135deg,#0a7c5c,#10b981)"}}>📞</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span className="footer-bottom-text">© {new Date().getFullYear()} فني الكويت - homesetupkw.com جميع الحقوق محفوظة</span>
        <div className="footer-bottom-links">
          <a href="#">سياسة الخصوصية</a>
          <a href="#">الشروط والأحكام</a>
          <a href={`tel:${PHONE}`} style={{color:"#10b981"}}>اتصل: {PHONE}</a>
        </div>
      </div>
    </footer>
  );
}
