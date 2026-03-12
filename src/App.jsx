import { useState } from "react";
import axios from "axios";

export default function App() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const verifyFile = async () => {
    if (!file) {
      alert("Chọn file PDF");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const res = await axios.post("http://localhost:3000/verify", formData);

      setResult(res.data);
    } catch (err) {
      alert("Verify lỗi");
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Kiểm tra chữ ký số</h2>

      <input
        type="file"
        accept="application/pdf"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <br />
      <br />

      <button onClick={verifyFile}>
        {loading ? "Đang kiểm tra..." : "Verify"}
      </button>

      <br />
      <br />

      {result && <pre>{JSON.stringify(result, null, 2)}</pre>}
    </div>
  );
}
