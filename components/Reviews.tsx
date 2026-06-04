const reviews = [
  { name:"عبدالله الزاد", role:"رجل أعمال", text:"لدي ثلاثة مباني تجارية. هوم ستيب الكويت يقومون بصيانتها دائمًا. أي حاجة متاحة على الفور عند الاتصال. دعمهم جيد جدًا وفريقهم الفني فعال للغاية.", initial:"ع", bg:"#dbeafe", color:"#1a6fb5" },
  { name:"كلام حسين", role:"مدير شركة", text:"أنا مدير شركة خاصة. كل إدارة مكتبنا تتم من قبلهم ولم نحصل على تقارير سيئة. الفنيون ماهرون وذوو خبرة كبيرة وتقنية عملهم متقدمة جدًا.", initial:"ك", bg:"#dcfce7", color:"#16a34a" },
  { name:"منير شودري", role:"صاحب منزل", text:"لدي 5 منازل وفي جميعها يعملون طوال الوقت. ليس هناك شك في خدمتهم. أحصل دائمًا على خدمة جيدة جدًا وأنا راضٍ تمامًا.", initial:"م", bg:"#fef3c7", color:"#d97706" },
  { name:"رضاول احمد", role:"معلم", text:"كنت في حاجة ماسة لإعداد كاميرات CC. وصلوا في الوقت المحدد وأكملوا جميع الأعمال بكفاءة. لم يكن أحد يستطيع أن يقدم لي مثل هذه الخدمة من قبل.", initial:"ر", bg:"#ede9fe", color:"#7c3aed" },
];
export default function Reviews() {
  return (
    <section id="reviews" className="reviews-section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge" style={{background:"rgba(245,158,11,0.12)",color:"#d97706"}}>آراء العملاء</div>
          <h2 className="section-title">ماذا يقول عملاؤنا؟</h2>
          <div style={{display:"flex",justifyContent:"center",gap:"4px",marginTop:"8px",alignItems:"center"}}>
            {"⭐⭐⭐⭐⭐".split("").map((s,i)=><span key={i} style={{fontSize:"20px"}}>{s}</span>)}
            <span style={{marginRight:"8px",fontSize:"14px",fontWeight:"700",color:"#64748b"}}>تقييم 5 نجوم</span>
          </div>
        </div>
        <div className="reviews-grid">
          {reviews.map(r => (
            <div key={r.name} className="review-card">
              <div className="review-stars">{"⭐⭐⭐⭐⭐".split("").map((s,i)=><span key={i}>{s}</span>)}</div>
              <p className="review-text">{r.text}</p>
              <div className="review-author">
                <div className="review-avatar" style={{background:r.bg,color:r.color}}>{r.initial}</div>
                <div>
                  <div className="review-name">{r.name}</div>
                  <div className="review-role">{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
