const PHONE = "92220730";
const WA = `https://wa.me/965${PHONE}`;
export default function FloatingButtons() {
  return (
    <div className="floating-btns">
      <a href={WA} target="_blank" className="float-btn float-wa" title="واتساب">💬</a>
      <a href={`tel:${PHONE}`} className="float-btn float-call" title="اتصل بنا">📞</a>
    </div>
  );
}
