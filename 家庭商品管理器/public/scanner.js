const scanBtn = document.getElementById("scanBtn");
const result = document.getElementById("result");

scanBtn.onclick = async () => {
  if (!('BarcodeDetector' in window)) {
    alert("此瀏覽器不支援 Barcode Detector。");
    return;
  }
  const detector = new BarcodeDetector({ formats: ["ean_13", "ean_8", "code_128"] });
  const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
  const video = document.createElement('video');
  video.srcObject = stream;
  video.play();
  result.innerHTML = "📷 掃描中...";
  const check = () => {
    detector.detect(video).then(async barcodes => {
      if (barcodes.length > 0) {
        const code = barcodes[0].rawValue;
        result.innerHTML = `✔ 掃描成功：${code}`;
        saveProduct(code);
        refreshList();
        stream.getTracks().forEach(t => t.stop());
        return;
      }
      requestAnimationFrame(check);
    });
  };
  check();
};