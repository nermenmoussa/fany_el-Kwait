const PHONE = "92220730";
const services = [
  { emoji:"📞", title:"فني بدالات باناسونيك", desc:"توفر خدمة إعداد لوحات التوزيع في الكويت حلولاً فعالة وموثوقة للشركات بفنيين مهرة ومعدات متقدمة.", color:"#dbeafe", accent:"#1a6fb5", href:"/services/pbx" },
  { emoji:"📹", title:"فني كاميرات مراقبة", desc:"خدمات تركيب كاميرات المراقبة في الكويت مع فنيين خبراء لإجراء عمليات تركيب سلسة ومضمونة.", color:"#dcfce7", accent:"#16a34a", href:"/services/cameras" },
  { emoji:"🔔", title:"فني انتركم الكويت", desc:"خدمة إعداد الاتصال الداخلي في الكويت حلول اتصالات سلسة مع فريق خبراء لتحسين نظامك.", color:"#fef3c7", accent:"#d97706", href:"/services/intercom" },
  { emoji:"👆", title:"فني اجهزة البصمة", desc:"خدمة إعداد جهاز بصمة الإصبع تضمن مصادقة دقيقة وموثوقة لتلبية احتياجات عملك بأعلى معايير.", color:"#fce7f3", accent:"#db2777", href:"/services/fingerprint" },
  { emoji:"🔊", title:"فني سماعات سقف", desc:"خدمة إعداد النظام الصوتي في الكويت حلول شاملة لتركيب الأجهزة الصوتية السكنية والتجارية.", color:"#ede9fe", accent:"#7c3aed", href:"/services/sound-system" },
  { emoji:"🔒", title:"قفل باب ذكي", desc:"خدمة إعداد القفل الذكي مع المساعدة المتخصصة للتثبيت الدقيق والفعال بأعلى معايير الأمان.", color:"#ffedd5", accent:"#ea580c", href:"/services/smart-lock" },
  { emoji:"📡", title:"كاميرات WiFi مراقبة", desc:"أنظمة كاميرات مراقبة واي فاي للمنازل والشركات مع إمكانية المشاهدة من الهاتف في أي وقت.", color:"#e0f2fe", accent:"#0284c7", href:"/services/wifi-cameras" },
  { emoji:"☎️", title:"فني تليفون ارضي", desc:"صيانة وتركيب هواتف منزلية أرضية في الكويت. خدمة احترافية سريعة بأسعار مناسبة.", color:"#d1fae5", accent:"#059669", href:"/services/landline" },
  { emoji:"🌐", title:"فني شبكات انترنت", desc:"تمديد وإعداد شبكات الإنترنت المنزلية والتجارية في الكويت. حلول واي فاي متطورة بجودة عالية.", color:"#f0fdf4", accent:"#15803d", href:"/services/internet" },
];
export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge" style={{background:"rgba(26,111,181,0.1)",color:"#1a6fb5"}}>خدماتنا</div>
          <h2 className="section-title">خدماتنا الشعبية</h2>
          <p className="section-desc">نقدم طيفاً واسعاً من خدمات الأمن والأجهزة الذكية للمنازل والمكاتب</p>
        </div>
        <div className="services-grid">
          {services.map(s => (
            <div key={s.title} className="service-card" style={{["--card-accent" as string]: s.accent}}>
              <style>{`.service-card:hover::before { background: linear-gradient(90deg, ${s.accent}, #f59e0b); }`}</style>
              <div className="service-card-top">
                <div className="service-icon" style={{background: s.color}}>
                  {s.emoji}
                </div>
                <div>
                  <div className="service-title">{s.title}</div>
                  <a href={`tel:${PHONE}`} className="service-phone" style={{color: s.accent}}>{PHONE}</a>
                </div>
              </div>
              <p className="service-desc">{s.desc}</p>
              <a href={`tel:${PHONE}`} className="service-link" style={{color: s.accent}}>
                اتصل الآن ←
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
