#!/bin/bash
# Double-click để chạy sleepytoken đến 07:00. Dừng sớm: Ctrl-C.
cd "$(dirname "$0")" || exit 1
if ! command -v claude >/dev/null 2>&1 || ! command -v codex >/dev/null 2>&1; then
  echo "Thiếu lệnh claude hoặc codex. Cài và đăng nhập cả hai rồi chạy lại."
  read -r -p "Nhấn Enter để đóng."
  exit 1
fi
./node_modules/sleepytoken/binaries/darwin-arm64/sleepytoken --config sleepytoken.toml run --until 07:00 --agents claude,codex "$@"
read -r -p "Đã xong. Nhấn Enter để đóng."
