import { useRouter } from "next/router";
import { useState } from "react";

export default function Basic() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [idNo, setIdNo] = useState("");
  const [province, setProvince] = useState("");

  const next = () => {
    if (!fullName || !phone) {
      alert("Nhập họ tên và SĐT");
      return;
    }
    if (!/^0\d{9}$/.test(phone)) {
      alert("SĐT VN phải 10 số, bắt đầu bằng 0");
      return;
    }
    sessionStorage.setItem(
      "lead.basic",
      JSON.stringify({ fullName, phone, idNo, province })
    );
    router.push("/apply/details");
  };

  return (
    <div style={{ padding: 16, fontFamily: "system-ui, Arial" }}>
      <h2>Thông tin cơ bản</h2>

      <label>Họ và tên</label>
      <input
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        style={{ width: "100%", padding: 8, margin: "6px 0" }}
      />

      <label>Số điện thoại</label>
      <input
        inputMode="tel"
        pattern="[0-9]*"
        value={phone}
        onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
        style={{ width: "100%", padding: 8, margin: "6px 0" }}
      />

      <label>CCCD/CMND</label>
      <input
        value={idNo}
        onChange={(e) => setIdNo(e.target.value)}
        style={{ width: "100%", padding: 8, margin: "6px 0" }}
      />

      <label>Tỉnh/Thành phố</label>
      <input
        value={province}
        onChange={(e) => setProvince(e.target.value)}
        style={{ width: "100%", padding: 8, margin: "6px 0" }}
      />

      <button
        onClick={next}
        style={{ width: "100%", padding: 12, marginTop: 12, fontSize: 16 }}
      >
        Tiếp tục
      </button>
    </div>
  );
}
