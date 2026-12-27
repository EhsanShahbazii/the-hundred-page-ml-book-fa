#!/usr/bin/env python3
"""
Builds book/index.html (and optional book/dist/preview.html) by combining:
  - Cover (matching Burkov's iconic low-poly blue-green cover)
  - Epigraph / Motto page (George Box quote + "read first, buy later")
  - All completed chapter fragments in book/chapters/*.html
  - Back cover (matching mirrored low-poly design + Persian book blurb + QR)

Usage:
  python3 book/build.py
"""
import glob
import os
import re
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
CHAPTERS_DIR = os.path.join(ROOT, "chapters")
OUT_HTML = os.path.join(ROOT, "index.html")

EXPECTED_CHAPTERS = [
    "00-preface.html",
    "01-introduction.html",
    "02-notation.html",
    "03-fundamental-algorithms.html",
    "04-anatomy.html",
    "05-basic-practice.html",
    "06-neural-networks.html",
    "07-problems-and-solutions.html",
    "08-advanced-practice.html",
    "09-unsupervised-learning.html",
    "10-other-forms.html",
    "11-conclusion.html",
]

TEMPLATE = """<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>کتاب صدصفحه‌ای یادگیری ماشین — آندری بورکوف (ترجمه‌ی فارسی)</title>
  <link rel="stylesheet" href="assets/katex/katex.min.css" />
  <link rel="stylesheet" href="styles.css" />
  <script defer src="assets/katex/katex.min.js"></script>
  <script defer src="assets/katex/contrib/auto-render.min.js"></script>
  <script defer src="assets/paginator.js"></script>
</head>
<body>
  <header class="reader-bar" role="toolbar" aria-label="نوار کنترل مطالعه کتاب">
    <div class="reader-brand">
      <span class="brand-full">کتاب صدصفحه‌ای یادگیری ماشین</span>
      <span class="brand-short">یادگیری ماشین</span>
      <span class="badge">فونت لحظه</span>
      <span class="page-counter" id="page-counter">در حال صفحه‌آرایی…</span>
    </div>
    <nav class="reader-controls">
      <label for="chapter-select" class="sr-only" style="position:absolute;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%)">پرش به فصل</label>
      <select id="chapter-select" aria-label="پرش به فصل">
        <option value="cover">جلد کتاب</option>
      </select>
      <button type="button" id="toggle-spread" class="desktop-only" aria-pressed="false">نمای کتاب باز</button>
      <select id="zoom-select" class="desktop-only" aria-label="بزرگنمایی">
        <option value="0.85">بزرگنمایی ۸۵٪</option>
        <option value="1" selected>بزرگنمایی ۱۰۰٪</option>
        <option value="1.15">بزرگنمایی ۱۱۵٪</option>
        <option value="1.3">بزرگنمایی ۱۳۰٪</option>
      </select>
      <a href="TheHundredPageML-Persian.pdf" class="btn-download" download aria-label="دانلود فایل PDF کتاب"><span>دانلود</span><bdi dir="ltr">PDF</bdi></a>
      <button type="button" id="btn-print" class="btn-print desktop-only">چاپ / خروجی <bdi dir="ltr">PDF</bdi></button>
    </nav>
  </header>

  <main id="book-viewport" class="book-viewport" aria-label="صفحات کتاب"></main>

  <!-- Hidden semantic source tree that paginator.js lays out into exact 7.5×9.25in pages -->
  <div id="book-source" aria-hidden="true">
    <div id="src-front-cover">
      <img class="cover-bg" src="assets/images/cover-bg.jpg" alt="طرح زمینه‌ی جلد کتاب" />
      <div class="cover-overlay">
        <div>
          <div class="cover-title-top">کتاب<br />صدصفحه‌ای</div>
          <div class="cover-title-main">یادگیری<br />ماشین</div>
          <div class="cover-title-sub-en" dir="ltr">The Hundred-Page Machine Learning Book</div>
        </div>
        <div class="cover-author-wrap">
          <div class="cover-author">آندری بورکوف</div>
          <div class="cover-author-en" dir="ltr">Andriy Burkov</div>
          <div class="cover-translator">ترجمه: احسان شهبازی — دانشجوی علم داده دانشگاه شهید بهشتی</div>
        </div>
      </div>
    </div>

    <div id="src-epigraph">
      <div class="epigraph-quote-box">
        <p class="epigraph-quote">«همه‌ی مدل‌ها غلط هستند، اما بعضی از آن‌ها مفیدند.»</p>
        <p class="epigraph-cite">— جورج باکس (<bdi dir="ltr">George Box</bdi>)</p>
      </div>
      <div class="epigraph-center">
        <p>این کتاب بر اساس اصل «اول بخوان، بعد بخر» منتشر شده است.</p>
        <p class="epigraph-note">ترجمه‌ی فارسی: <strong>احسان شهبازی</strong> — دانشجوی علم داده دانشگاه شهید بهشتی</p>
        <p class="epigraph-note">صفحه‌آرایی‌شده منطبق بر طراحی نسخه‌ی اصلی با فونت لحظه</p>
      </div>
    </div>

__CHAPTERS_HTML__

    <div id="src-back-cover">
      <img class="cover-bg" src="assets/images/back-cover-bg.jpg" alt="طرح زمینه‌ی پشت جلد کتاب" />
      <div class="back-cover-overlay">
        <div>
          <h2 class="back-cover-heading">تمام آنچه برای شروع و تسلط بر یادگیری ماشین لازم است — در یک کتاب کوتاه، دقیق و کاربردی</h2>
          <p class="back-cover-text">آندری بورکوف، پژوهشگر و مهندس باتجربه‌ی یادگیری ماشین، در این کتاب فشرده و خواندنی، فقط بخش‌هایی از دانش عظیم یادگیری ماشین را گلچین کرده که از دهه‌ی ۱۹۶۰ تا امروز واقعاً در عمل ارزشمند و کاربردی بوده‌اند. هیچ حاشیه‌ی اضافی و اثبات خسته‌کننده‌ای در کار نیست؛ فقط مفاهیم کلیدی، فرمول‌های ضروری، نکات مهندسی دنیای واقعی و شهودی که به شما کمک می‌کند درست فکر کنید.</p>
          <p class="back-cover-text">در این کتاب با این مباحث آشنا می‌شوید:</p>
          <ul class="back-cover-bullets">
            <li>یادگیری با نظارت، بدون نظارت، نیمه‌نظارت‌شده و تقویتی</li>
            <li>الگوریتم‌های بنیادین: رگرسیون خطی و لجستیک، درخت تصمیم، <bdi dir="ltr">SVM</bdi> و <bdi dir="ltr">kNN</bdi></li>
            <li>مبانی عملی و پیشرفته: <bdi dir="ltr">feature engineering</bdi>، ارزیابی مدل، جلوگیری از <bdi dir="ltr">overfitting</bdi> و کار با دیتاست‌های نامتوازن</li>
            <li>شبکه‌های عصبی عمیق (<bdi dir="ltr" lang="en" class="en">MLP</bdi>، <bdi dir="ltr" lang="en" class="en">CNN</bdi>، <bdi dir="ltr" lang="en" class="en">RNN</bdi>، <bdi dir="ltr" lang="en" class="en">seq2seq</bdi> و <bdi dir="ltr" lang="en" class="en">attention</bdi>)</li>
            <li>خوشه‌بندی، کاهش بُعد (<bdi dir="ltr">PCA</bdi>، <bdi dir="ltr">UMAP</bdi>)، سیستم‌های پیشنهاددهنده و <bdi dir="ltr">word embedding</bdi></li>
          </ul>
          <p class="back-cover-text">چه تازه‌کار باشید و بخواهید تصویری روشن و بی‌دردسر از کل این حوزه به دست بیاورید، و چه متخصصی باشید که به دنبال یک مرجع جمع‌وجور برای ایده‌پردازی و مرور سریع است، این کتاب دقیقاً برای شما نوشته شده است.</p>
        </div>
        <div class="back-cover-bottom">
          <div class="back-cover-author">
            <strong>آندری بورکوف</strong> (<bdi dir="ltr" lang="en" class="en">Andriy Burkov</bdi>) دارای دکترای هوش مصنوعی از دانشگاه لاوال کاناداست و سال‌ها سرپرستی تیم‌های یادگیری ماشین در شرکت‌های فناوری را بر عهده داشته است. این کتاب بر پایه‌ی اصل «اول بخوان، بعد بخر» در دسترس خوانندگان قرار گرفته است.
            <div style="margin-top:5pt;"><strong>ترجمه‌ی فارسی:</strong> احسان شهبازی — دانشجوی علم داده دانشگاه شهید بهشتی</div>
            <div class="back-cover-site" dir="ltr" style="margin-top:5pt;">theMLbook.com</div>
          </div>
          <img class="back-cover-qr" src="assets/images/qr/qr-ch00-p004.png" alt="کد QR ویکی همراه کتاب" />
        </div>
      </div>
    </div>
  </div>
</body>
</html>
"""


def main():
    included = []
    missing = []
    chapter_blocks = []

    for fname in EXPECTED_CHAPTERS:
        path = os.path.join(CHAPTERS_DIR, fname)
        if os.path.exists(path):
            with open(path, "r", encoding="utf-8") as f:
                content = f.read().strip()
            if content:
                chapter_blocks.append(f"    <!-- === {fname} === -->\n{content}")
                included.append(fname)
                continue
        missing.append(fname)

    # Validate image references exist
    full_ch_html = "\n\n".join(chapter_blocks)
    img_refs = set(re.findall(r'src="(assets/[^"]+)"', full_ch_html))
    broken_imgs = []
    for ref in sorted(img_refs):
        if not os.path.exists(os.path.join(ROOT, ref)):
            broken_imgs.append(ref)

    html = TEMPLATE.replace("__CHAPTERS_HTML__", full_ch_html)
    with open(OUT_HTML, "w", encoding="utf-8") as f:
        f.write(html)

    print(f"Built {OUT_HTML} ({len(html):,} bytes)")
    print(f"Included chapters ({len(included)}/{len(EXPECTED_CHAPTERS)}): {', '.join(included)}")
    if missing:
        print(f"Not yet written ({len(missing)}): {', '.join(missing)}")
    if broken_imgs:
        print("ERROR - BROKEN IMAGE REFS:", broken_imgs, file=sys.stderr)
        sys.exit(1)
    else:
        print(f"All {len(img_refs)} referenced chapter images verified on disk!")


if __name__ == "__main__":
    main()
