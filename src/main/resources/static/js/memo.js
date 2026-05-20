function post() {

  /**
   * 表示するHTMLを生成する処理
   * @param XHR サーバーと通信しているオブジェクト 
   * @returns html 返すhtmlを記述した変数
   */
  const buildHTMl = (XHR) => {
    // リクエストの結果responseプロパティにデータがセットされるのでそこから更新後のデータを取得
      const item = XHR.response;
      const html = `
        <div class="post">
          <div class="post-date">
            投稿日時:${item.createdAt}
          </div>
          <div class="post-content">
           ${item.content}
          </div>
        </div>
      `;
      return html;
  };


  // 送信ボタンが押されたらformの情報を取得する
  const submit = document.getElementById("submit");
  submit.addEventListener("click", (e) => {
    // プラウザの規定のイベント処理を無効化
    e.preventDefault();
    // formの値を取得
    const form = document.getElementById("form");
    const formData = new FormData(form);

    // リクエストを送る
    // サーバーと通信するオブジェクトを生成
    const XHR = new XMLHttpRequest();
    // 初期値をセットする
    XHR.open("POST", "/posts", true);
    XHR.responseType = "json";
    // データを送る
    XHR.send(formData);
    // 正常に処理が終わったら下記の処理を行う
    // XHRの中のonloadプロパティに処理を挿入、この処理はデフォルトで前記処理が正常に行われたら実行される
    XHR.onload = () => {
      if(XHR.status != 200){
        alert(`Error ${XHR.status}: ${XHR.response.error}`);
        return null;
      }
      const list = document.getElementById("list");
      const formText = document.getElementById("content");
      list.insertAdjacentHTML("afterend", buildHTMl(XHR));
      // formの中身をリセット
      formText.value = "";
    };
  })
};

window.addEventListener('load', post);