(function () {
  // Tạo root #__next
  var root = document.getElementById("__next");
  if (!root) {
    root = document.createElement("div");
    root.id = "__next";
    document.body.appendChild(root);
  }

  // Dữ liệu Next (phải khớp buildId trong out/_next/static)
  var nextData = {
    props: { pageProps: {} },
    page: "/",
    query: {},
    buildId: "K9c6y88sqvb1XLsAQ9vqB", // ✅ cập nhật đúng buildId mới
    nextExport: true,
    autoExport: true,
    isFallback: false,
    scriptLoader: [],
  };

  // Tạo thẻ <script id="__NEXT_DATA__" type="application/json">...</script>
  var script = document.getElementById("__NEXT_DATA__");
  if (!script) {
    script = document.createElement("script");
    script.id = "__NEXT_DATA__";
    script.type = "application/json";
    document.body.appendChild(script);
  }
  script.textContent = JSON.stringify(nextData);
})();
