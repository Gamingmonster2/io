# حقن قسم "مقالات هذا الموقع" في صفحات المواقع المنقولة (idempotent بعلامة TO-ARTICLES)
$ErrorActionPreference = "Stop"
$root = Join-Path $PSScriptRoot "app\public\legacy"

$map = @{
  "a"     = @{ name = "أدوات A";          items = @(@{ s = "browser-tools-no-install"; t = "أدوات ويب تعمل بدون تثبيت أي شيء" }) }
  "coin"  = @{ name = "الذهب والعملات";    items = @(@{ s = "gold-price-basics"; t = "سعر الذهب: لماذا يختلف سعر المحل عن السعر العالمي؟" }, @{ s = "gold-vs-silver-vs-dollar"; t = "الذهب أم الفضة أم الدولار: أين تحفظ قيمتك؟" }) }
  "g"     = @{ name = "جيو بوينت";         items = @(@{ s = "geo-tools-guide"; t = "الأدوات الجغرافية: من الإحداثيات إلى الاتجاه" }) }
  "h"     = @{ name = "الكتابة الصوتية";   items = @(@{ s = "arabic-speech-to-text-tips"; t = "الكتابة الصوتية العربية: نصائح لدقة أفضل" }) }
  "i"     = @{ name = "متتبع المصروفات";   items = @(@{ s = "simple-expense-tracking"; t = "تتبع المصروفات: الطريقة البسيطة التي تستمر عليها" }, @{ s = "household-budget-plan"; t = "مصروف البيت: كيف توزع راتبك على الشهر؟" }) }
  "inbox" = @{ name = "Inbox استشارات";    items = @(@{ s = "inbox-zero-basics"; t = "صندوق وارد صفر: طريقة بسيطة لإدارة بريدك وقراراتك" }) }
  "n"     = @{ name = "صانع PWA";          items = @(@{ s = "what-is-pwa"; t = "ما هو PWA ولماذا يهم صاحب الموقع؟" }, @{ s = "pwa-explained"; t = "Progressive Web Apps Explained: Why They Matter" }) }
  "p"     = @{ name = "تشخيص السيارات";    items = @(@{ s = "obd-codes-before-workshop"; t = "قبل أن تذهب للورشة: كيف تقرأ كود عطل السيارة؟" }, @{ s = "obd-codes-beginner-guide"; t = "Reading OBD-II Codes: A Beginner's Guide Before the Mechanic" }) }
  "r"     = @{ name = "حرب الدرونز";       items = @(@{ s = "drone-combat-3d"; t = "حرب الدرونز: لعبة ثلاثية الأبعاد في المتصفح" }) }
  "t"     = @{ name = "محرك T";            items = @(@{ s = "secure-pdf-sharing"; t = "قبل أن تشارك ملف PDF: فحص سريع يحميك" }) }
  "v"     = @{ name = "الموثق الآمن";      items = @(@{ s = "password-storage-basics"; t = "حفظ كلمات المرور: القواعد التي تحمي فعلاً" }) }
  "whisper" = @{ name = "همس";             items = @(@{ s = "speaking-fluency-tips"; t = "الطلاقة في الكلام: تمارين عملية بدل الحفظ" }) }
  "word"  = @{ name = "كلمة";              items = @(@{ s = "dictionary-lookup-tips"; t = "كيف تبحث في القاموس بذكاء؟ نصائح لفهم الكلمة لا حفظها" }) }
}

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)

foreach ($slug in $map.Keys) {
  $file = Join-Path $root "$slug\index.html"
  if (-not (Test-Path $file)) { Write-Output "SKIP (no file): $slug"; continue }
  $html = [System.IO.File]::ReadAllText($file, [System.Text.Encoding]::UTF8)
  if ($html.Contains("<!-- TO-ARTICLES -->")) { Write-Output "SKIP (already): $slug"; continue }

  $m = $map[$slug]
  $links = ""
  foreach ($it in $m.items) {
    $links += '<a href="https://to.com.ly/articles/' + $it.s + '" style="display:inline-block;padding:8px 14px;background:rgba(59,130,246,.15);border:1px solid rgba(96,165,250,.35);border-radius:999px;color:#bfdbfe;text-decoration:none;font-size:14px">' + $it.t + '</a>'
  }
  $block = @"
<!-- TO-ARTICLES -->
<div id="to-articles" style="direction:rtl;font-family:Tahoma,'Segoe UI',Arial,sans-serif;background:#0f172a;color:#e2e8f0;margin:32px auto;max-width:960px;padding:20px 22px;border:1px solid rgba(255,255,255,.12);border-radius:18px">
  <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
    <strong style="font-size:18px;color:#fff">&#128218; مقالات $($m.name)</strong>
    <a href="https://to.com.ly/articles?project=$slug" style="font-size:13px;font-weight:bold;color:#93c5fd;text-decoration:none">كل مقالات الموقع &larr;</a>
  </div>
  <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px">$links</div>
</div>
<!-- /TO-ARTICLES -->

"@
  if ($html.Contains("</body>")) {
    $idx = $html.LastIndexOf("</body>")
    $html = $html.Substring(0, $idx) + $block + $html.Substring($idx + 7)
  } else {
    $html = $html + $block
  }
  [System.IO.File]::WriteAllText($file, $html, $utf8NoBom)
  Write-Output "INJECTED: $slug"
}
