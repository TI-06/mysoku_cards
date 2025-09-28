// 認証チェック
const user = sessionStorage.getItem("viewer");
if (!user) {
  location.href = "index.html";
}

// 表示
document.getElementById("welcome").textContent = `ようこそ ${user} さん`;

// ログアウト
document.getElementById("logout").onclick = () => {
  sessionStorage.removeItem("viewer");
  location.href = "index.html";
};

// 物件一覧取得
(async () => {
  try {
    const res = await fetch("items.json?" + Date.now());
    const items = await res.json();
    renderGallery(items);
  } catch (e) {
    document.getElementById("content").textContent = "データ読み込みに失敗しました";
  }
})();

function renderGallery(items) {
  if (!items.length) {
    document.getElementById("content").textContent = "登録された物件はありません";
    return;
  }
  const wrap = document.getElementById("content");
  wrap.innerHTML = "";
  items.forEach(it => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="images">
        <img src="${it.leftUrl}" alt="left">
        <img src="${it.rightUrl}" alt="right">
      </div>
      <h2>${escapeHtml(it.title || "無題")}</h2>
      <p>${escapeHtml(it.note || "")}</p>
      <small>${new Date(it.createdAt).toLocaleString()}</small>
    `;
    wrap.appendChild(card);
  });
}

function escapeHtml(str){
  return str.replace(/[&<>"']/g, s => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[s]));
}
