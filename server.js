const express = require("express");
const axios = require("axios");

const app = express();
const PORT = 3000;

app.use(express.json());
//middleware giúp server hiểu và xử lý dữ liệu json trong request và response

//hàm dùng để gửi request đến api vietcap và lấy dữ liệu về
async function fetchVietcap(group) {
  const url = "https://trading.vietcap.com.vn/api/price/v1/w/priceboard/tickers/price/group"; 
  //địa chỉ api

  const res = await axios.post( //axios.post → HTTP → Vietcap → trả về
    url,
    { group },
    {
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "User-Agent": "Mozilla/5.0",
        "Origin": "https://trading.vietcap.com.vn",
        "Referer": "https://trading.vietcap.com.vn/"
      },
      timeout: 10000
    }
  );

  return res.data;
}
//endpoint: địa chỉ để gọi API, cửa ai gõ đúng địa chỉ thì server mở cửa trả dữ liệu
app.get("/api/vietcap", async (req, res) => {
  try {
    const group = req.query.group || "HOSE";

    const data = await fetchVietcap(group);

    console.log(data);

    res.json({
      source: "vietcap",
      group,
      total: data?.data?.length || 0,
      data: data
    });

  } catch (err) {
    res.status(500).json({
      error: "Cannot fetch vietcap data",
      detail: err.response?.status,
      message: err.message
    });
  }
});

//bắt đầu server
app.listen(PORT, () => {
  console.log(`🚀 Vietcap API running at http://localhost:${PORT}`);
});
