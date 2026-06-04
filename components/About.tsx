const PHONE = "92220730";
const WA = `https://wa.me/965${PHONE}`;
const features = [
  { title: "خدمة قابلة للتخصيص", desc: "اختر خدمة بالساعة أو اليومية أو الشهرية أو بسعر ثابت حسب احتياجاتك." },
  { title: "العروض والخصومات", desc: "نركز دائمًا على الوضع الاقتصادي لعملائنا ونقدم أفضل الأسعار مع خصومات دورية." },
  { title: "لا رسوم خفية", desc: "سبع سنوات من الخدمة الاحترافية في الكويت بدون أي رسوم مخفية. شفافية تامة." },
  { title: "نفس فريق العمل دائمًا", desc: "نعين فريق خبراء دائم لخدمتك لأننا نعلم مدى الإحباط من وجود فرق مختلفة." },
  { title: "حجز وادفع بسهولة", desc: "يتم حجز المواعيد عبر الإنترنت بعملية بسيطة أو عبر الاتصال بنا مباشرة." },
  { title: "أدوات متطورة", desc: "نستخدم تقنيات متقدمة وأحدث المعدات. فريقنا يحضر معداته لكل خدمة." },
  { title: "حلول ميسورة التكلفة", desc: "التركيز على تقديم أعلى جودة بأسعار معقولة. رضا العملاء هو هدفنا الأساسي." },
  { title: "خبرتنا تتحدث", desc: "قدمنا الخدمات الأكثر جدارة بالثقة خلال السنوات السبع الماضية في الكويت." },
];
const points = [
  "أفراد واعون وموثوقون يعملون بجد",
  "يرتدون الزي الرسمي وودودون ومهذبون",
  "تمت مقابلتهم وفحصهم وتدريبهم",
  "معتمدون لتقديم خدمات متخصصة",
  "محترفون واضحون في جميع الأوقات",
  "نؤمن بالطرق الصديقة للبيئة",
  "الصحة والنظافة أولويتنا القصوى",
  "نأخذ القائمة المرجعية ونرحب بتعليقاتك",
  "نتبع معايير الصناعة ولوائح الوكالة الرسمية",
  "سعداء دائمًا بتلبية متطلباتك المحددة",
  "دعم العملاء ورضاهم هو الهدف الرئيسي",
];
export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge" style={{background:"rgba(26,111,181,0.1)",color:"#1a6fb5"}}>لماذا نحن؟</div>
          <h2 className="section-title">لماذا نحن مختلفون؟</h2>
          <p className="section-desc">ما الذي يميزنا ويجعلك تختارنا؟</p>
        </div>
        <div className="features-grid">
          {features.map(f => (
            <div key={f.title} className="feature-card">
              <div className="feature-icon">✅</div>
              <div className="feature-title">{f.title}</div>
              <div className="feature-desc">{f.desc}</div>
            </div>
          ))}
        </div>
        <div className="about-cta-box">
          <div className="about-cta-inner">
            <div>
              <h2 className="about-cta-title">لماذا نحن الشركة الأولى في الكويت؟</h2>
              <p className="about-cta-subtitle">مالك المنزل الذي يستحق الثقة – نضمن أن خدماتنا تشمل:</p>
              <div className="points-list">
                {points.map(p => (
                  <div key={p} className="point-item">
                    <div className="point-dot">✓</div>
                    {p}
                  </div>
                ))}
              </div>
            </div>
            <div className="cta-right">
              <div className="cta-contact-box">
                <div className="cta-contact-title">تواصل معنا الآن</div>
                <div className="cta-contact-sub">احصل على عرض سعر مجاني!</div>
                <div className="cta-btns">
                  <a href={`tel:${PHONE}`} className="btn-primary" style={{justifyContent:"center"}}>📞 اتصل: {PHONE}</a>
                  <a href={WA} target="_blank" className="btn-whatsapp" style={{justifyContent:"center"}}>💬 واتساب</a>
                </div>
              </div>
              <div className="cta-percent-box">
                <div className="cta-percent-num">100%</div>
                <div className="cta-percent-label">ضمان رضا العملاء</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
