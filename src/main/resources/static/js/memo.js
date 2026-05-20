function post() {
  // 送信ボタンが押されたらformの情報を取得する
  const submit = document.getElementById("submit");
  submit.addEventListener("click", (e) => {
    e.preventDefault();
    // formの値を取得
    const form = document.getElementById("form");
    const formData = new FormData(form);

    // リクエストを送る
    const XHR = new XMLHttpRequest();
    XHR.open("POST", "/posts", true);
    XHR.responseType = "json";
    XHR.send(formData);
  })
};

window.addEventListener('load', post);