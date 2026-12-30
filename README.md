# 音ノート | TinyASR

日本語の音声をブラウザ内で文字にします。マイク入力・音声ファイルの読み込み・再生・編集・コピー・TXT 保存に対応しています。

## 使い方

1. このページの **Code → Download ZIP** で取得し、展開します。
2. `index.html` を最新版の Chrome または Edge で開きます。
3. 表記を選び、録音を開始するか WAV・MP3 などの音声ファイルを選びます。録音にはマイクの許可が必要です。
4. 認識後に文章を編集し、閉じる前に保存してください。TXT は原則 CP932 で、変換できない文字がある場合は UTF-8 保存を選べます。

モデルとエンジンは同じフォルダーの JS ファイルに分けて格納しています。HTML と一緒に保管してください。音声・文章を外部に送信しません。長い録音はメモリを多く使うため、短く分けてください。人名や数字は音声を聞き直して確認してください。

## 使用したソフトウェア

- [TinyASR](https://github.com/dkaraush/tinyasr) の WebAssembly と Web Worker、[日本語モデル](https://huggingface.co/TelegramMessenger/TinyASR)（Apache-2.0）
- [Silero VAD](https://github.com/snakers4/silero-vad)（MIT）

各ライセンスの全文はアプリ内の「使い方とライセンス」に収録しています。
