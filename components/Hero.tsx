"use client";
const PHONE = "92220730";
const WA = `https://wa.me/965${PHONE}`;
const badges = [{icon:"🛡️",text:"7 سنوات خبرة"},{icon:"⭐",text:"خدمة 5 نجوم"},{icon:"🕐",text:"متاح 24 ساعة"},{icon:"✅",text:"ضمان الجودة"}];
const marquee = ["دعم العملاء دائمًا","اشتراك صيانة شهري","فريق مدرب بالكامل","خصومات متكررة","خدمة 5 نجوم","24 ساعة نشط","سعر مناسب","رضا 100%","7 سنوات خبرة","الكويت كلها"];
export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div>
          <div className="hero-badge">⭐ الأفضل في الكويت منذ 7 سنوات</div>
          <h1 className="hero-title">
            <span className="brand-name">فني الكويت</span>
            للأجهزة الذكية و <span className="blue-text">أنظمة الأمن</span>
          </h1>
          <p className="hero-desc">فريق متخصص لتركيب كاميرات المراقبة، الانتركم، بدالات باناسونيك، قفل ذكي وسماعات السقف في جميع مناطق الكويت. أسعار مناسبة وضمان على جميع الأعمال.</p>
          <div className="hero-btns">
            <a href={`tel:${PHONE}`} className="btn-primary">📞 اتصل الآن: {PHONE}</a>
            <a href={WA} target="_blank" rel="noopener" className="btn-whatsapp">💬 واتساب</a>
          </div>
          <div className="hero-badges">
            {badges.map(b=>(
              <div key={b.text} className="hero-badge-item">
                <span style={{fontSize:"20px"}}>{b.icon}</span>
                <span>{b.text}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card">
            <div className="hero-emoji-grid">
              {["📹","🔒","📞","🔊","📡","💡","🏠","⚡","🛡️"].map((e,i)=>(
                <div key={i} className="hero-emoji-item">{e}</div>
              ))}
            </div>
            <div className="hero-phone-display">
              <div className="hero-phone-number">{PHONE}</div>
              <div className="hero-phone-label">فني الكويت - اتصل الآن</div>
            </div>
          </div>
          <div className="hero-float-1">
            <div className="num">+500</div>
            <div className="lbl">عميل سعيد</div>
          </div>
          <div className="hero-float-2">
            <div className="num">7+</div>
            <div className="lbl">سنوات خبرة</div>
          </div>
        </div>
      </div>
      <div className="marquee-bar">
        <div className="marquee-track">
          {[...marquee,...marquee].map((item,i)=>(
            <span key={i} className="marquee-item">{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
