#!/usr/bin/env bash
# check-dashes.sh — بوابة قبل الكوميت
#
# بترجع فشل (exit 1) لو فيه شرطة طويلة «—» في أي ملف HTML.
# السبب: الشرطة الطويلة علامة كتابة آلية، وممنوعة في قواعد سكوربيو.
#
# الاستخدام:
#   ./check-dashes.sh            # فحص كامل، فشل لو فيه أي شرطة
#   ./check-dashes.sh --list     # يعرض الملفات والعدد بس، من غير فشل
#   ./check-dashes.sh --update   # يحدّث .dashes-baseline بالوضع الحالي
#
# الملفات اللي في .dashes-baseline معروفة ومتسجلة للتنضيف، ومش بتوقف الكوميت.
# أي شرطة في ملف مش في الـbaseline = فشل، لأنها تراجع جديد.

set -u
cd "$(dirname "$0")" || exit 2

BASELINE=".dashes-baseline"
MODE="${1:-check}"

mapfile -t FILES < <(find . -name '*.html' -not -path './.git/*' | sort)

declare -A KNOWN=()
if [ -f "$BASELINE" ]; then
  while IFS= read -r line; do
    [ -n "$line" ] && KNOWN["$line"]=1
  done < "$BASELINE"
fi

dirty=0; known=0; newbad=0
report=""

for f in "${FILES[@]}"; do
  n=$(grep -c '—' "$f" 2>/dev/null || true)
  [ "${n:-0}" -eq 0 ] && continue
  rel="${f#./}"
  dirty=$((dirty+1))
  if [ -n "${KNOWN[$rel]:-}" ]; then
    known=$((known+1))
    report+="  [معروف] $rel ($n)\n"
  else
    newbad=$((newbad+1))
    report+="  [جديد]  $rel ($n)\n"
  fi
done

if [ "$MODE" = "--update" ]; then
  : > "$BASELINE"
  for f in "${FILES[@]}"; do
    n=$(grep -c '—' "$f" 2>/dev/null || true)
    [ "${n:-0}" -eq 0 ] || echo "${f#./}" >> "$BASELINE"
  done
  echo "اتحدث $BASELINE: $dirty ملف"
  exit 0
fi

if [ "$dirty" -eq 0 ]; then
  echo "نضيف: مفيش شرطة طويلة في أي HTML ($((${#FILES[@]})) ملف)."
  exit 0
fi

printf "%b" "$report"
echo
echo "إجمالي: $dirty ملف فيهم شرطة طويلة (معروف: $known، جديد: $newbad)."
echo "صلّح الجديد الأول. لو الملف معروف ومستني التنضيف، سيبه في $BASELINE."

if [ "$MODE" = "--list" ]; then exit 0; fi
[ "$newbad" -gt 0 ] && exit 1
exit 0
