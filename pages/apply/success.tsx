import Link from "next/link";

export default function Success() {
  return (
    <div
      style={{
        padding: 16,
        textAlign: "center",
        fontFamily: "system-ui, Arial",
      }}
    >
      <h2>Đã nhận thông tin</h2>
      <p>Chúng tôi sẽ liên hệ sớm nhất.</p>
      <Link href="/">
        <button
          style={{ width: "100%", padding: 12, marginTop: 12, fontSize: 16 }}
        >
          Về trang chính
        </button>
      </Link>
    </div>
  );
}
