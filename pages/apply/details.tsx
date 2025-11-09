import { useRouter } from "next/router";
import { useState } from "react";

const WEBHOOK =
  process.env.NEXT_PUBLIC_WEBHOOK_URL || "https://webhook.site/your-id";

export default function Details() {
  const router = useRouter();
  const [purpose, setPurpose] = useState("Vay tín chấp");
  const [limit, setLimit] = useState("");
  const [income, setIncome] = useState("");
  const [agree, setAgree] = useState(false);

  const submit = async () => {
    if (!agree) {
      alert("Vui lòng đồng ý điều khoản");
      return;
    }
    const basic = JSON.parse(sessionStorage.getItem("lead.basic") || "{}");
    const payload = {
      ...basic,
      demand: { purpose, limit, income },
      source: "zalo-miniapp",
      submittedAt: new Date().toISOString(),
    };

    try {
      const res = await fetch(WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(await res.text());
      sessionStorage.removeItem("lead.basic");
      router.replace("/apply/success");
    } catch (e: any) {
      alert("Gửi thất bại: " + e.message);
    }
  };

  return (
    <div style={{ padding: 16, fontFamily: "system-ui, Arial" }}>
      <h2>Nhu cầu</h2>

      <label>Mục đích</label>
      <input
        value={purpose}
        onChange={(e) => setPurpose(e.target.value)}
        style={{ width: "100%", padding: 8, margin: "6px 0" }}
      />

      <label>Hạn mức mong muốn (VND)</label>
      <input
        type="number"
        value={limit}
        onChange={(e) => setLimit(e.target.value)}
        style={{ width: "100%", padding: 8, margin: "6px 0" }}
      />

      <label>Thu nhập (VND/tháng)</label>
      <input
        type="number"
        value={income}
        onChange={(e) => setIncome(e.target.value)}
        style={{ width: "100%", padding: 8, margin: "6px 0" }}
      />

      <div style={{ marginTop: 8 }}>
        <label>
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
          />{" "}
          Tôi đồng ý cho phép sử dụng dữ liệu để tư vấn
        </label>
      </div>

      <button
        onClick={submit}
        style={{ width: "100%", padding: 12, marginTop: 12, fontSize: 16 }}
      >
        Xác nhận & Gửi
      </button>
    </div>
  );
}
