import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import Link from "next/link";

const PHONE = "92220730";
const WA = `https://wa.me/965${PHONE}`;

export interface ServicePageProps {
  title: string; subtitle: string; emoji: string;
  description: string; longDescription: string;
  benefits: string[]; steps: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  brands?: string[]; color: string; accent: string; bg: string;
}

export default function ServicePageLayout(p: ServicePageProps) {
  return (
    <main>
      <Navbar />
      {/* HERO */}
      <section className="service-page-hero" style={{background:`linear-gradient(135deg,${p.bg},#ecfdf5,#e0f2fe)`}}>
        <div className="service-page-hero-inner">
          <div>
            <Link href="/" className="back-link" style={{color:p.accent}}>← العودة للرئيسية</Link>
            <div className="service-page-badge" style={{background:`${p.bg}`,color:p.accent,border:`1px solid ${p.accent}30`}}>{p.subtitle}</div>
            <h1 className="service-page-title">{p.title}</h1>
            <p className="service-page-desc">{p.description}</p>
            <div className="service-page-btns">
              <a href={`tel:${PHONE}`} className="btn-primary">📞 اتصل: {PHONE}</a>
              <a href={WA} target="_blank" rel="noopener" className="btn-whatsapp">💬 واتساب</a>
            </div>
          </div>
          <div style={{display:"flex",justifyContent:"center"}}>
            <div className="service-page-visual" style={{background:`linear-gradient(135deg,${p.accent},${p.color})`}}>
              <span style={{fontSize:"72px"}}>{p.emoji}</span>
              <div style={{color:"white",fontWeight:900,fontSize:"1.2rem",textAlign:"center",padding:"0 16px"}}>{p.title}</div>
              <div style={{color:"rgba(255,255,255,.8)",fontSize:"14px"}}>{PHONE}</div>
            </div>
          </div>
        </div>
      </section>

      {/* LONG DESC */}
      <section className="service-long-desc">
        <div className="service-long-desc-inner">{p.longDescription}</div>
      </section>

      {/* BENEFITS */}
      <section className="benefits-section">
        <div className="container">
          <div className="section-header">
            <div className="section-badge" style={{background:`${p.bg}`,color:p.accent}}>مميزاتنا</div>
            <h2 className="section-title">لماذا تختارنا؟</h2>
          </div>
          <div className="benefits-grid">
            {p.benefits.map((b,i)=>(
              <div key={i} className="benefit-item">
                <div className="benefit-check" style={{background:`${p.bg}`,color:p.accent}}>✓</div>
                {b}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section className="steps-section">
        <div className="container">
          <div className="section-header">
            <div className="section-badge" style={{background:`${p.bg}`,color:p.accent}}>طريقة العمل</div>
            <h2 className="section-title">كيف نعمل؟</h2>
          </div>
          <div className="steps-inner">
            {p.steps.map((s,i)=>(
              <div key={i} className="step-item">
                <div className="step-left">
                  <div className="step-num" style={{background:`linear-gradient(135deg,${p.accent},${p.color})`}}>{i+1}</div>
                  {i<p.steps.length-1 && <div className="step-line"/>}
                </div>
                <div className="step-content">
                  <div className="step-title">{s.title}</div>
                  <div className="step-desc">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRANDS */}
      {p.brands && p.brands.length>0 && (
        <section className="brands-section">
          <div className="brands-inner">
            <div className="section-header">
              <div className="section-badge" style={{background:`${p.bg}`,color:p.accent}}>الماركات</div>
              <h2 className="section-title">الماركات التي نتعامل معها</h2>
            </div>
            <div className="brands-grid">
              {p.brands.map(b=><span key={b} className="brand-tag" style={{color:p.accent}}>{b}</span>)}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="faq-section">
        <div className="container">
          <div className="section-header">
            <div className="section-badge" style={{background:`${p.bg}`,color:p.accent}}>أسئلة شائعة</div>
            <h2 className="section-title">الأسئلة الشائعة</h2>
          </div>
          <div className="faq-inner">
            {p.faqs.map((f,i)=>(
              <div key={i} className="faq-item" style={{background:`${p.bg}50`,border:`1px solid ${p.accent}20`}}>
                <div className="faq-q"><span style={{color:p.accent,fontSize:"18px"}}>★</span>{f.q}</div>
                <div className="faq-a">{f.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="service-cta">
        <div className="service-cta-inner">
          <h2>هل تحتاج {p.title}؟</h2>
          <p>تواصل مع فني الكويت الآن واحصل على عرض سعر مجاني</p>
          <div className="service-cta-btns">
            <a href={`tel:${PHONE}`} className="btn-secondary" style={{fontSize:"1rem",padding:"14px 32px"}}>📞 اتصل: {PHONE}</a>
            <a href={WA} target="_blank" rel="noopener" className="btn-whatsapp" style={{fontSize:"1rem",padding:"14px 32px"}}>💬 واتساب مباشرة</a>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingButtons />
    </main>
  );
}
