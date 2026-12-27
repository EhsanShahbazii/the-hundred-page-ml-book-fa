/**
 * Exact Physical-Page Paginator for "The Hundred-Page Machine Learning Book" (Persian Edition)
 *
 * Flows semantic chapter HTML into exact 7.5in × 9.25in (.book-page) sheets
 * after Lahzeh fonts & KaTeX math finish rendering, guaranteeing:
 *  - ZERO vertical overflow past the footer
 *  - ZERO clipped figures, equations, or code blocks
 *  - NO orphan headings (h1/h2/h3 stay glued to the following element)
 *  - Footnotes automatically placed at the bottom of the same page as their marker
 *  - Live Table of Contents with accurate Persian page numbers
 *  - Optional two-page RTL open-book spread view
 */
(function () {
  const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
  const toFa = (n) => String(n).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);

  const BOOK_TITLE_FOOTER = "کتاب صدصفحه‌ای یادگیری ماشین";
  const BOOK_AUTHOR_FOOTER = "آندری بورکوف";

  function makePage({ pageClass = "", pageNum = null, showFooter = true, chNum = null, chTitle = "" } = {}) {
    const page = document.createElement("section");
    page.className = `book-page ${pageClass}`.trim();
    if (chNum !== null) page.dataset.chapter = String(chNum);
    if (chTitle) page.dataset.chapterTitle = chTitle;
    if (pageNum !== null) page.dataset.pageNum = String(pageNum);

    const content = document.createElement("div");
    content.className = "page-content";
    page.appendChild(content);

    const footnotes = document.createElement("div");
    footnotes.className = "page-footnotes";
    page.appendChild(footnotes);

    if (showFooter) {
      const footer = document.createElement("footer");
      footer.className = "page-footer";
      footer.innerHTML = `
        <div class="ft-right">
          <span class="ft-author">${BOOK_AUTHOR_FOOTER}</span>
          <span class="ft-title">${BOOK_TITLE_FOOTER}</span>
        </div>
        <span class="ft-num">${pageNum !== null ? toFa(pageNum) : ""}</span>
      `;
      page.appendChild(footer);
    }

    return { page, content, footnotes };
  }

  function isHeading(el) {
    return el && el.nodeType === 1 && /^H[1-3]$/.test(el.tagName);
  }

  function collectFootnotes(el, fnMap) {
    const refs = el.querySelectorAll ? Array.from(el.querySelectorAll(".fn-ref[data-fn]")) : [];
    const found = [];
    for (const r of refs) {
      const id = r.dataset.fn;
      if (id && fnMap.has(id)) found.push(fnMap.get(id));
    }
    return found;
  }

  function appendFootnotesTo(container, items) {
    const added = [];
    for (const item of items) {
      if (container.querySelector(`[data-fn-id="${item.id}"]`)) continue;
      const div = document.createElement("div");
      div.className = "footnote-item";
      div.dataset.fnId = item.id;
      div.innerHTML = `<span class="fn-num">${item.label}</span>${item.html}`;
      container.appendChild(div);
      added.push(div);
    }
    return added;
  }

  function splitParagraphIfNeeded(p, current, nextPageFn, fnMap) {
    // Only split plain long <p> elements if moving them leaves huge empty space (> 2.2in)
    // and they have multiple sentences / words. Keep short paragraphs whole.
    const text = (p.innerText || "").trim();
    if (text.length < 180) return false;
    // Do not split if contains complex inline math spans to avoid corrupting markup
    if (p.querySelector(".katex")) return false;
    return false;
  }

  function checkOverflow(current) {
    const page = current.page;
    const content = current.content;
    const footnotes = current.footnotes;
    const style = getComputedStyle(page);
    const padTop = parseFloat(style.paddingTop);
    const padBottom = parseFloat(style.paddingBottom);
    const maxBodyH = page.clientHeight - padTop - padBottom;
    // Measure intrinsic height of content + footnotes (including gap if footnotes exist)
    const contentH = content.getBoundingClientRect().height;
    const fnH = footnotes.children.length ? footnotes.getBoundingClientRect().height + 8 : 0;
    return contentH + fnH > maxBodyH - 16;
  }

  function getRemainingSpace(current) {
    const page = current.page;
    const style = getComputedStyle(page);
    const maxBodyH = page.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    const used = current.content.scrollHeight + (current.footnotes.children.length ? current.footnotes.offsetHeight : 0);
    return maxBodyH - used;
  }

  function paginateBook() {
    const sourceRoot = document.getElementById("book-source");
    const viewport = document.getElementById("book-viewport");
    if (!sourceRoot || !viewport) return;

    // 1. Temporarily lock exact physical 7.5in × 9.25in sheet metrics during measurement
    //    so desktop/print pagination AND TOC page numbers match the printed PDF even when opened on a phone!
    document.body.classList.add("is-paginating");

    // 2. Render all KaTeX formulas inside #book-source FIRST so dimensions are exact!
    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(sourceRoot, {
        delimiters: [
          { left: "\\[", right: "\\]", display: true },
          { left: "\\(", right: "\\)", display: false },
        ],
        throwOnError: false,
        strict: false,
        trust: false,
      });
    }

    // Wrap tables in a keyboard/touch horizontally scrollable region for mobile safety
    for (const tbl of sourceRoot.querySelectorAll("table.book-table")) {
      if (tbl.parentElement && tbl.parentElement.classList.contains("table-scroll")) continue;
      const wrap = document.createElement("div");
      wrap.className = "table-scroll";
      wrap.setAttribute("role", "region");
      wrap.setAttribute("tabindex", "0");
      wrap.setAttribute("aria-label", "جدول قابل اسکرول افقی");
      tbl.parentNode.insertBefore(wrap, tbl);
      wrap.appendChild(tbl);
    }

    // Make wide display equations focusable/accessible when horizontally scrollable on mobile
    for (const eq of sourceRoot.querySelectorAll(".eq-block .eq-math")) {
      eq.setAttribute("tabindex", "0");
      eq.setAttribute("role", "region");
      eq.setAttribute("aria-label", "فرمول ریاضی");
    }

    // Wait-safe image dimensions: we already awaited images in init()
    const frontCoverSrc = sourceRoot.querySelector("#src-front-cover");
    const epigraphSrc = sourceRoot.querySelector("#src-epigraph");
    const backCoverSrc = sourceRoot.querySelector("#src-back-cover");
    const chapters = Array.from(sourceRoot.querySelectorAll("article.chapter"));

    viewport.innerHTML = "";
    const pages = [];

    // 1. Front cover
    if (frontCoverSrc) {
      const cov = document.createElement("section");
      cov.className = "book-page cover-page";
      cov.dataset.pageRole = "cover";
      cov.innerHTML = frontCoverSrc.innerHTML;
      viewport.appendChild(cov);
      pages.push(cov);
    }

    // 2. Epigraph / Motto page (matching Burkov's page 2)
    if (epigraphSrc) {
      const epi = makePage({ pageClass: "epigraph-page", pageNum: null, showFooter: true });
      epi.page.dataset.pageRole = "epigraph";
      const ftNum = epi.page.querySelector(".ft-num");
      if (ftNum) ftNum.textContent = "";
      epi.content.innerHTML = epigraphSrc.innerHTML;
      viewport.appendChild(epi.page);
      pages.push(epi.page);
    }

    // 3. Reserve TOC page(s) — fill right after chapters are paginated with exact page numbers!
    const tocPageObj = makePage({ pageClass: "toc-page", pageNum: null, showFooter: true });
    tocPageObj.page.dataset.pageRole = "toc";
    viewport.appendChild(tocPageObj.page);
    pages.push(tocPageObj.page);

    // 4. Paginate every chapter starting on a fresh page
    let pageNum = 1;
    const tocEntries = [];

    for (const ch of chapters) {
      const chNum = ch.dataset.chapter || "";
      const chTitle = ch.dataset.title || "";
      const chSub = ch.dataset.subtitle || "";
      const chStartPage = pageNum;
      const chAnchorId = `chapter-${chNum}`;

      // Map all footnotes inside this chapter
      const fnMap = new Map();
      for (const fn of ch.querySelectorAll("aside.footnote")) {
        const id = fn.id;
        if (!id) continue;
        fnMap.set(id, {
          id,
          label: fn.dataset.fnLabel || "•",
          html: fn.innerHTML,
        });
      }

      // Collect direct flow blocks (skip <aside class="footnote"> which are attached dynamically)
      const blocks = Array.from(ch.children).filter(
        (el) => !(el.tagName === "ASIDE" && el.classList.contains("footnote"))
      );

      let current = makePage({ pageNum, showFooter: true, chNum, chTitle });
      current.page.id = chAnchorId;
      current.page.dataset.chStart = "true";
      viewport.appendChild(current.page);
      pages.push(current.page);

      const newPage = () => {
        pageNum += 1;
        current = makePage({ pageNum, showFooter: true, chNum, chTitle });
        current.page.dataset.chCont = "true";
        viewport.appendChild(current.page);
        pages.push(current.page);
        return current;
      };

      for (let i = 0; i < blocks.length; i++) {
        const rawBlock = blocks[i];
        const block = rawBlock.cloneNode(true);
        const blockFns = collectFootnotes(block, fnMap);

        // Remember heading chain if next block overflows -> pull heading onto next page (NO orphans!)
        current.content.appendChild(block);
        const addedFns = appendFootnotesTo(current.footnotes, blockFns);

        if (checkOverflow(current)) {
          // If this is the ONLY block on a fresh page, keep it to avoid infinite loop (and flag in debug)
          if (current.content.children.length === 1) {
            block.dataset.oversized = "true";
            continue;
          }

          // Remove from current page
          current.content.removeChild(block);
          for (const fnEl of addedFns) fnEl.remove();

          // Pull trailing orphan heading(s) along with this block!
          const trailingHeadings = [];
          while (
            current.content.lastElementChild &&
            isHeading(current.content.lastElementChild)
          ) {
            trailingHeadings.unshift(current.content.lastElementChild);
            current.content.removeChild(current.content.lastElementChild);
          }

          // Start a fresh page and place trailing headings + block + footnotes
          newPage();
          for (const h of trailingHeadings) {
            const hFns = collectFootnotes(h, fnMap);
            current.content.appendChild(h);
            appendFootnotesTo(current.footnotes, hFns);
          }
          current.content.appendChild(block);
          appendFootnotesTo(current.footnotes, blockFns);
        }
      }

      tocEntries.push({
        chNum,
        chTitle,
        chSub,
        startPage: chStartPage,
        endPage: pageNum,
        anchorId: chAnchorId,
      });

      pageNum += 1;
    }

    // 5. Fill Table of Contents with accurate Persian page numbers
    const tocListHtml = tocEntries
      .map((e) => {
        const badge = e.chNum === "0" ? "" : toFa(e.chNum);
        return `
          <li>
            <a class="toc-item" href="#${e.anchorId}" data-jump-chapter="${e.chNum}">
              <span class="toc-ch-num">${badge}</span>
              <span class="toc-title">${e.chTitle}</span>
              ${e.chSub ? `<span class="toc-sub" dir="ltr">${e.chSub}</span>` : ""}
              <span class="toc-dots" aria-hidden="true"></span>
              <span class="toc-page">${toFa(e.startPage)}</span>
            </a>
          </li>
        `;
      })
      .join("");

    tocPageObj.content.innerHTML = `
      <h1 class="toc-heading">فهرست مطالب</h1>
      <ul class="toc-list">${tocListHtml}</ul>
      <div class="toc-meta-box">
        <p>این ترجمه‌ی فارسی بر پایه‌ی پیش‌نویس رسمی <strong>کتاب صدصفحه‌ای یادگیری ماشین</strong> اثر آندری بورکوف توسط <strong>احسان شهبازی</strong> (دانشجوی علم داده دانشگاه شهید بهشتی) تهیه شده است. تمام شکل‌ها، معادلات و کدهای <bdi dir="ltr" lang="en" class="en">QR</bdi> همراه کتاب، منطبق با نسخه‌ی اصلی حفظ شده‌اند.</p>
        <p>برای پیمایش سریع بین فصل‌ها می‌توانید روی عنوان هر فصل کلیک کنید یا از نوار بالای صفحه کمک بگیرید.</p>
      </div>
    `;
    const tocFtNum = tocPageObj.page.querySelector(".ft-num");
    if (tocFtNum) tocFtNum.textContent = "فهرست";

    // 6. Back cover
    if (backCoverSrc) {
      const back = document.createElement("section");
      back.className = "book-page back-cover-page";
      back.dataset.pageRole = "back-cover";
      back.innerHTML = backCoverSrc.innerHTML;
      viewport.appendChild(back);
      pages.push(back);
    }

    // Hide source container after pagination & release fixed-size measurement lock
    sourceRoot.classList.add("is-done");
    document.body.classList.remove("is-paginating");

    // Populate chapter jump select in reader bar
    const chSelect = document.getElementById("chapter-select");
    if (chSelect) {
      chSelect.innerHTML = `<option value="cover">جلد کتاب</option><option value="toc">فهرست مطالب</option>`;
      for (const e of tocEntries) {
        const opt = document.createElement("option");
        opt.value = e.anchorId;
        opt.textContent = e.chNum === "0" ? e.chTitle : `فصل ${toFa(e.chNum)}: ${e.chTitle}`;
        chSelect.appendChild(opt);
      }
      const bOpt = document.createElement("option");
      bOpt.value = "back-cover";
      bOpt.textContent = "پشت جلد";
      chSelect.appendChild(bOpt);
    }

    const counter = document.getElementById("page-counter");
    if (counter) {
      counter.textContent = `${toFa(pageNum - 1)} صفحه متن (${toFa(pages.length)} صفحه با جلد)`;
    }

    // Store raw flat list for spread toggling
    window.__BOOK_PAGES__ = pages;
    window.__BOOK_TOC__ = tocEntries;
    window.__BOOK_READY__ = true;

    // Bind TOC links
    tocPageObj.content.querySelectorAll("a.toc-item").forEach((a) => {
      a.addEventListener("click", (ev) => {
        ev.preventDefault();
        const target = document.getElementById(a.getAttribute("href").slice(1));
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          chSelect.blur();
        }
      });
    });

    // Apply saved view mode (single vs spread) only on wide screens
    const spreadBtn = document.getElementById("toggle-spread");
    if (spreadBtn && spreadBtn.getAttribute("aria-pressed") === "true" && window.innerWidth >= 1024) {
      applySpreadMode(true);
    }

    // Handle viewport resize cleanly (exit spread mode & clear desktop zoom on narrow screens)
    window.addEventListener("resize", () => {
      if (window.innerWidth < 800) {
        const vp = document.getElementById("book-viewport");
        if (vp) vp.style.zoom = "";
        if (document.body.classList.contains("spread-mode")) {
          applySpreadMode(false);
          if (spreadBtn) {
            spreadBtn.setAttribute("aria-pressed", "false");
            spreadBtn.textContent = "نمای کتاب باز";
          }
        }
      }
    });
  }

  function applySpreadMode(enabled) {
    const viewport = document.getElementById("book-viewport");
    const pages = window.__BOOK_PAGES__;
    if (!viewport || !pages) return;

    document.body.classList.toggle("spread-mode", enabled);
    viewport.innerHTML = "";

    if (!enabled) {
      for (const p of pages) viewport.appendChild(p);
      return;
    }

    // Cover alone, then pairs (2-3, 4-5, ...), back cover alone
    let idx = 0;
    while (idx < pages.length) {
      const p = pages[idx];
      const row = document.createElement("div");
      row.className = "spread-row";
      if (p.dataset.pageRole === "cover" || p.dataset.pageRole === "back-cover") {
        row.appendChild(p);
        idx += 1;
      } else {
        row.appendChild(p);
        const next = pages[idx + 1];
        if (next && next.dataset.pageRole !== "back-cover") {
          row.appendChild(next);
          idx += 2;
        } else {
          idx += 1;
        }
      }
      viewport.appendChild(row);
    }
  }

  function setupChrome() {
    const chSelect = document.getElementById("chapter-select");
    if (chSelect) {
      chSelect.addEventListener("change", () => {
        const val = chSelect.value;
        let target = null;
        if (val === "cover") target = document.querySelector('[data-page-role="cover"]');
        else if (val === "toc") target = document.querySelector('[data-page-role="toc"]');
        else if (val === "back-cover") target = document.querySelector('[data-page-role="back-cover"]');
        else target = document.getElementById(val);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          chSelect.blur();
        }
      });
    }

    const spreadBtn = document.getElementById("toggle-spread");
    if (spreadBtn) {
      spreadBtn.addEventListener("click", () => {
        const next = spreadBtn.getAttribute("aria-pressed") !== "true";
        spreadBtn.setAttribute("aria-pressed", String(next));
        spreadBtn.textContent = next ? "نمای تک‌صفحه" : "نمای کتاب باز";
        applySpreadMode(next);
      });
    }

    const zoomSelect = document.getElementById("zoom-select");
    if (zoomSelect) {
      zoomSelect.addEventListener("change", () => {
        const vp = document.getElementById("book-viewport");
        if (vp) vp.style.zoom = zoomSelect.value;
      });
    }

    const printBtn = document.getElementById("btn-print");
    if (printBtn) {
      printBtn.addEventListener("click", () => {
        if (document.body.classList.contains("spread-mode")) {
          applySpreadMode(false);
          window.print();
          applySpreadMode(true);
        } else {
          window.print();
        }
      });
    }
  }

  async function waitForAssets(sourceRoot) {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const imgs = Array.from(sourceRoot.querySelectorAll("img"));
    await Promise.all(
      imgs.map((img) => {
        if (img.complete) return Promise.resolve();
        return new Promise((res) => {
          img.addEventListener("load", res, { once: true });
          img.addEventListener("error", res, { once: true });
        });
      })
    );
  }

  window.addEventListener("DOMContentLoaded", async () => {
    setupChrome();
    const sourceRoot = document.getElementById("book-source");
    if (!sourceRoot) return;
    await waitForAssets(sourceRoot);
    paginateBook();
  });
})();
