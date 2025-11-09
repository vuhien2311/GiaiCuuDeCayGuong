import Link from "next/link";

export default function Landing() {
  return (
    <div style={{ padding: 16, fontFamily: "system-ui, Arial" }}>
      <h1>Đăng ký tư vấn nhanh</h1>
      <p>Điền thông tin để được gọi lại.</p>
      <div style={{ marginTop: 16 }}>
        <Link href="/apply/basic">
          <button style={{ width: "100%", padding: 12, fontSize: 16 }}>
            Đăng ký ngay
          </button>
        </Link>
      </div>
    </div>
  );
}
