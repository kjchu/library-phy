let db;
const request = indexedDB.open("InventoryDB", 1);
request.onupgradeneeded = function () {
  db = request.result;
  db.createObjectStore("products", { keyPath: "id" });
};
request.onsuccess = function () {
  db = request.result;
  refreshList();
};
function saveProduct(id) {
  const tx = db.transaction("products", "readwrite");
  const store = tx.objectStore("products");
  store.put({ id, addedAt: Date.now() });
}
function refreshList() {
  const tx = db.transaction("products", "readonly");
  const store = tx.objectStore("products");
  const request = store.getAll();
  request.onsuccess = function () {
    const list = document.getElementById("list");
    list.innerHTML = "";
    request.result.forEach(item => {
      const li = document.createElement("li");
      li.textContent = `${item.id}（${new Date(item.addedAt).toLocaleString()}）`;
      list.appendChild(li);
    });
  };
}