"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import "./typing-tutor.css";

function initTypingTutor() {
  /* ---------- Content: change or add words and sentences here ---------- */
  const WORDS = (
    "a as ask all add dad sad fall glass flask hall half flag glad gas had has shall salad lad " +
    "see feel field like life fish file he she said idea safe kid desk leaf seed high light ride read girl rule fire dear hard sure real hurt rush " +
    "they that this the try yes day year tree street letter study great three story sister style water write world work flower follow show tower word " +
    "paper people play happy quick quiet queen square apple pupil help post move very mother family summer simple drive river love live " +
    "computer number clean cat book bring back class school teacher science picture bench nice blue lunch notebook internet india keyboard " +
    "mouse screen window button typing practice student exam zero size prize box next fox lazy extra maze puzzle mix"
  ).split(" ");
  const SENTENCES = [
    "Practice every day and your typing speed will grow.",
    "A good student reads one new page every morning.",
    "Keep your eyes on the screen and not on the keyboard.",
    "The computer class starts at nine in the morning.",
    "India has many languages, festivals and colours.",
    "My sister drinks milk before she goes to school.",
    "Please save your file before you close the window.",
    "The quick brown fox jumps over the lazy dog.",
    "Small steps taken every day lead to big results.",
    "We planted three mango trees near the village school.",
    "Always sit straight and keep your fingers on the home row.",
    "The train was late, so we played a word game.",
    "Typing without looking at the keys saves a lot of time.",
    "He won the first prize in the science quiz.",
    "Never share your password with anyone.",
    "The rain stopped and the children ran outside to play.",
  ];
  const MORE = (
    "ash dash lash flash slash hash sash gash gala saga alas lads lass fads gags jag lag sag flags falls halls glasses " +
    "red ten pen top pot tip put wet use our out tea eat sit set hit get got let pet run sun fun gun cut cup bus bag big box man map van ban can fan " +
    "tiger paper super water tired quite route party pretty pepper report property quarter require territory tree upper outer pour your tour " +
    "monkey banana cabin common cannon vacuum combine van cave move zoom buzz lazy fuzzy exam mixed taxi " +
    "good room moon food cook door poor rain train plane grain green black brown white yellow orange purple silver golden garden market " +
    "village station doctor farmer driver player singer writer leader winner dinner butter letter better matter number member " +
    "morning evening weather holiday journey kitchen library hospital festival elephant mountain question sentence language beautiful important " +
    "different education knowledge dictionary technology electricity temperature opportunity information communication development government " +
    "environment university experience interesting necessary successful responsibility application environmental transportation congratulations " +
    "printer monitor folder desktop document internet password software hardware download website keyboard connection programming"
  ).split(" ");
  const ALLWORDS = [...new Set([...WORDS, ...MORE])];
  const NAMES =
    "Riya Aman Priya Rahul Neha Arjun Kavya Rohan Pooja Vikas Sneha Karan Anita Mohit Deepa Suresh Meena Imran Fatima Gurpreet Joseph Zoya Yash Lakshmi Harsh Tina Uday Om Esha Bina".split(
      " ",
    );
  const CITIES =
    "Delhi Mumbai Kolkata Chennai Jaipur Lucknow Bhopal Patna Pune Surat Nagpur Indore Kochi Agra Ranchi Guwahati Amritsar Varanasi Hyderabad Udaipur Mysuru Shimla Dehradun".split(
      " ",
    );
  const WHO = [
    "My brother",
    "My sister",
    "The teacher",
    "Our neighbour",
    "The young farmer",
    "A clever student",
    "My best friend",
    "The shopkeeper",
    "Our captain",
    "The old doctor",
    "His uncle",
    "Her mother",
    "The bus driver",
    "My grandfather",
    "The new manager",
    "A kind nurse",
    "The village painter",
    "Our class monitor",
    "The young singer",
    "My cousin",
  ];
  const DOES = [
    "reads a new book",
    "drinks a cup of tea",
    "writes a long letter",
    "plays a word game",
    "cleans the big table",
    "tells a funny story",
    "sings an old song",
    "learns a new skill",
    "helps a small child",
    "draws a bright picture",
    "buys fresh fruit",
    "works on the computer",
    "checks the notebook",
    "talks about science",
    "waters the small plants",
    "opens the front gate",
    "counts the old coins",
    "repairs a broken chair",
    "cooks rice and vegetables",
    "prints a colour photo",
    "reads the daily newspaper",
    "solves a hard puzzle",
    "packs a heavy bag",
    "plays cricket with friends",
    "feeds the hungry birds",
    "fills the online form",
    "takes a short walk",
    "makes a paper boat",
  ];
  const WHERE = [
    "near the station",
    "in the library",
    "at the market",
    "under the mango tree",
    "beside the river",
    "in the garden",
    "at the school",
    "in the front room",
    "behind the old temple",
    "at the bus stop",
    "near the post office",
    "in the computer lab",
    "on the roof",
    "outside the bank",
    "by the kitchen window",
  ];
  const WHEN = [
    "every morning",
    "after lunch",
    "before sunset",
    "on Sunday",
    "every evening",
    "during the holidays",
    "when the rain stops",
    "twice a week",
    "before breakfast",
    "late at night",
    "on Saturday",
    "in the winter",
    "after the exam",
    "at five in the evening",
  ];
  const LINK = ["and then", "but", "so", "while", "because"];

  /* ---------- 100 lessons: each one builds fresh text every time it opens ---------- */
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const drill =
    (keys, known = "") =>
    () => {
      const s = keys.repeat(known ? 3 : 1) + known;
      return Array.from({ length: rnd(3, 5) }, () => pick([...s])).join("");
    };
  const words = (letters, min, max, need = "") => {
    const list = ALLWORDS.filter(
      (w) =>
        w.length >= min &&
        w.length <= max &&
        [...w].every((c) => letters.includes(c)) &&
        (!need || [...need].some((c) => w.includes(c))),
    );
    return () => pick(list);
  };
  const either =
    (...f) =>
    () =>
      pick(f)();
  const cap = (w) => w[0].toUpperCase() + w.slice(1),
    low = (s) => s[0].toLowerCase() + s.slice(1);
  const phrase = () => `${pick(WHO)} ${pick(DOES)}`;
  const shortS = () => phrase() + ".",
    midS = () => `${phrase()} ${pick([...WHERE, ...WHEN])}.`,
    fullS = () => `${phrase()} ${pick(WHERE)} ${pick(WHEN)}.`;
  const longS = () =>
    `${phrase()} ${pick(WHERE)}, ${pick(LINK)} ${low(pick(WHO))} ${pick(DOES)} ${pick(WHEN)}.`;
  const sentence = () =>
    Math.random() < 0.4 ? pick(SENTENCES) : pick([midS, fullS])();
  const num = (a, b) => () => String(rnd(a, b)),
    two = (n) => String(n).padStart(2, "0");
  const price = () => `Rs. ${rnd(1, 99) * 10}`,
    date = () => `${two(rnd(1, 28))}/${two(rnd(1, 12))}/${rnd(1990, 2030)}`,
    clock = () => `${rnd(1, 12)}:${two(rnd(0, 59))}`;
  const mail = () => `${low(pick(NAMES))}${rnd(1, 99)}@example.com`,
    pct = () => `${rnd(1, 100)}%`,
    sum = () => {
      const a = rnd(2, 50),
        b = rnd(2, 50);
      return `${a} + ${b} = ${a + b}`;
    };
  const brac = () => `(${pick(ALLWORDS)})`,
    quote = () => `"${cap(pick(ALLWORDS))}"`,
    tag = () => "#" + pick(ALLWORDS),
    dash = () => `${pick(ALLWORDS)}-${pick(ALLWORDS)}`;
  const ask = () => `Does ${low(pick(WHO))} live ${pick(WHERE)}?`,
    wow = () =>
      `What a ${pick(["great", "lovely", "bright", "busy", "happy"])} ${pick(["day", "morning", "school", "garden", "market"])}!`;
  const said = () => `"${phrase()}," said ${pick(NAMES)}.`;
  const numS = () =>
    `${pick(NAMES)} bought ${rnd(2, 60)} ${pick(["pens", "books", "mangoes", "notebooks", "tickets"])} for Rs. ${rnd(11, 999)} in ${pick(CITIES)}.`;
  const meet = () =>
    `The train from ${pick(CITIES)} to ${pick(CITIES)} leaves at ${clock()} on ${date()}.`;
  const offer = () =>
    `${pick(NAMES)} (${mail()}) scored ${pct()} in the exam & won prize #${rnd(1, 50)}!`;
  const HOME = "asdfghjkl;",
    TOP = HOME + "qwertyuiop",
    ABC = "abcdefghijklmnopqrstuvwxyz",
    LC = "QWERTASDFGZXCVB",
    RC = "YUIOPHJKLNM";
  /* Each lesson: [name, what to type, how many pieces] */
  const LEVELS = [
    [
      "Home row",
      [
        ["F J", drill("fj"), 14],
        ["D K", drill("dk", "fj"), 15],
        ["F J D K mix", drill("fjdk"), 16],
        ["S L", drill("sl", "fjdk"), 16],
        ["A ;", drill("a;", "fjdksl"), 17],
        ["Eight home keys", drill("asdfjkl;"), 18],
        ["G H", drill("gh", "asdfjkl;"), 18],
        ["Full home row", drill(HOME), 20],
        ["Home row words", words(HOME, 2, 4), 20],
        ["Home row challenge", either(words(HOME, 3, 7), drill(HOME)), 24],
      ],
    ],
    [
      "Top row",
      [
        ["E I", drill("ei", HOME), 18],
        ["R U", drill("ru", HOME + "ei"), 18],
        ["Words with E I R U", words(HOME + "eiru", 2, 5, "eiru"), 20],
        ["T Y", drill("ty", HOME + "eiru"), 20],
        ["W O", drill("wo", HOME + "eiruty"), 20],
        ["Words with T Y W O", words(HOME + "eirutywo", 3, 6, "tywo"), 21],
        ["Q P", drill("qp", TOP), 21],
        ["Full top row", drill("qwertyuiop"), 22],
        ["Top row words", words(TOP, 3, 6, "qwertyuiop"), 23],
        ["Top row challenge", either(words(TOP, 5, 9), drill(TOP)), 25],
      ],
    ],
    [
      "Bottom row",
      [
        ["V M", drill("vm", TOP), 20],
        ["C N", drill("cn", TOP + "vm"), 20],
        ["Words with V M C N", words(TOP + "vmcn", 3, 6, "vmcn"), 22],
        ["B and comma", drill("b,", TOP + "vmcn"), 21],
        ["X and full stop", drill("x.", TOP + "vmcnb"), 21],
        ["Z and slash", drill("z/", TOP + "vmcnbx"), 21],
        ["Full bottom row", drill("zxcvbnm,./"), 22],
        ["Bottom row words", words(ABC, 3, 6, "zxcvbnm"), 24],
        ["All three rows", drill(ABC + ";,./"), 24],
        [
          "Bottom row challenge",
          either(words(ABC, 5, 10, "zxcvbnm"), drill("zxcvbnm,./")),
          26,
        ],
      ],
    ],
    [
      "Word speed",
      [
        ["2 and 3 letter words", words(ABC, 2, 3), 26],
        ["3 letter words", words(ABC, 3, 3), 28],
        ["4 letter words", words(ABC, 4, 4), 27],
        ["4 and 5 letter words", words(ABC, 4, 5), 27],
        ["5 letter words", words(ABC, 5, 5), 27],
        ["5 and 6 letter words", words(ABC, 5, 6), 27],
        ["6 letter words", words(ABC, 6, 6), 27],
        ["7 and 8 letter words", words(ABC, 7, 8), 25],
        ["Long words", words(ABC, 8, 11), 23],
        ["Word challenge", words(ABC, 9, 20), 24],
      ],
    ],
    [
      "Capital letters",
      [
        ["Left hand capitals", drill(LC), 20],
        ["Right hand capitals", drill(RC), 20],
        ["All capitals", drill(LC + RC), 22],
        ["Names", () => pick(NAMES), 22],
        ["Cities", () => pick(CITIES), 20],
        [
          "Names and cities",
          either(
            () => pick(NAMES),
            () => pick(CITIES),
          ),
          25,
        ],
        ["Capital words", () => cap(words(ABC, 4, 7)()), 26],
        ["Words in full capitals", () => words(ABC, 3, 6)().toUpperCase(), 24],
        [
          "Who lives where",
          () => `${pick(NAMES)} lives in ${pick(CITIES)}.`,
          7,
        ],
        [
          "Capitals challenge",
          () =>
            `${pick(NAMES)} and ${pick(NAMES)} went from ${pick(CITIES)} to ${pick(CITIES)}.`,
          5,
        ],
      ],
    ],
    [
      "Sentences",
      [
        ["Short sentences 1", shortS, 5],
        ["Short sentences 2", shortS, 6],
        ["Medium sentences 1", midS, 5],
        ["Medium sentences 2", midS, 6],
        ["Useful sentences", () => pick(SENTENCES), 5],
        ["Full sentences 1", fullS, 5],
        ["Full sentences 2", fullS, 6],
        ["Mixed sentences", sentence, 6],
        ["Sentences with commas", longS, 4],
        ["Sentence challenge", longS, 5],
      ],
    ],
    [
      "Numbers",
      [
        ["1 2 3 4 5", drill("12345"), 22],
        ["6 7 8 9 0", drill("67890"), 22],
        ["All numbers", drill("1234567890"), 24],
        ["2 digit numbers", num(10, 99), 34],
        ["3 digit numbers", num(100, 999), 30],
        ["5 digit numbers", num(10000, 99999), 24],
        ["Years and words", either(num(1947, 2030), words(ABC, 4, 6)), 28],
        [
          "Numbers in sentences",
          () =>
            `${pick(NAMES)} has ${rnd(10, 999)} ${pick(["books", "coins", "stamps", "marbles"])}.`,
          8,
        ],
        ["Shopping sentences", numS, 5],
        ["Number challenge", either(numS, num(100000, 9999999)), 9],
      ],
    ],
    [
      "Symbols",
      [
        ["Question marks", ask, 6],
        ["Exclamation marks", wow, 9],
        ["Hyphens", dash, 15],
        ["Brackets and quotes", either(brac, quote), 22],
        ["Prices and percent", either(price, pct), 26],
        ["Dates and times", either(date, clock), 22],
        ["Hash tags and sums", either(tag, sum), 20],
        ["Email addresses", mail, 12],
        ["Who said what", said, 6],
        [
          "Symbol challenge",
          either(mail, date, sum, quote, pct, dash, price),
          24,
        ],
      ],
    ],
    [
      "Paragraphs",
      [
        ["Paragraph 1", fullS, 7],
        ["Paragraph 2", either(fullS, sentence), 8],
        ["Paragraph 3", longS, 6],
        ["Paragraph 4", either(longS, ask), 8],
        ["Paragraph 5", either(longS, said), 8],
        ["Paragraph 6", either(longS, numS), 8],
        ["Paragraph 7", longS, 8],
        ["Paragraph 8", either(longS, said, ask), 10],
        ["Paragraph 9", either(longS, numS, said), 10],
        ["Paragraph challenge", longS, 10],
      ],
    ],
    [
      "Typing master",
      [
        ["Train times", meet, 8],
        ["Office details", either(meet, numS), 9],
        ["Exam results", offer, 7],
        ["Mixed office work", either(offer, numS, meet), 9],
        ["Long words test", words(ABC, 8, 20), 50],
        ["Symbols and sentences", either(offer, said, longS), 10],
        ["Speed run", longS, 12],
        ["Accuracy run", either(offer, meet), 11],
        ["Everything together", either(offer, meet, numS, said, longS), 13],
        ["Final master test", either(offer, meet, numS, said, longS, ask), 17],
      ],
    ],
  ];
  const LESSONS = LEVELS.flatMap(([level, list]) =>
    list.map(([name, unit, count]) => ({ level, name, unit, count })),
  );
  /* Builds text and avoids pieces used in this text or shown last time */
  function make(unit, count, old = []) {
    const used = [];
    for (let i = 0; i < count; i++) {
      let u,
        n = 0;
      do u = unit();
      while (
        n++ < 40 &&
        (used.includes(u) || (n < 25 && old.includes(u)) || u === used[i - 1])
      );
      used.push(u);
    }
    return used;
  }
  /* ---------- Helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s),
    app = $("#app");
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  /* Every student has separate stars and scores; only the sound setting and the name list are shared */
  let student = null;
  const keyOf = (k) =>
    "dktype_" +
    (student && k !== "sound" && k !== "students" && k !== "active_student"
      ? "@" + student.toLowerCase() + "_"
      : "") +
    k;
  const load = (k, d) => {
    try {
      return JSON.parse(localStorage.getItem(keyOf(k))) ?? d;
    } catch {
      return d;
    }
  };
  const save = (k, v) => {
    try {
      localStorage.setItem(keyOf(k), JSON.stringify(v));
    } catch {}
  };
  const touch =
    matchMedia("(pointer:coarse)").matches ||
    (navigator.maxTouchPoints > 0 && innerWidth < 900);
  let onKey = null,
    cleanup = [];
  function screen(html, tab) {
    cleanup.forEach((f) => f());
    cleanup = [];
    onKey = null;
    app.innerHTML = html;
    document.querySelectorAll(".conf").forEach((e) => e.remove());
    const play = touch && !!$(".kb");
    document.body.classList.toggle("play", play);
    document.body.classList.toggle("login", tab === "login");
    document.body.dataset.page = tab;
    if (play) scrollTo(0, 0);
    document
      .querySelectorAll("nav [data-go]")
      .forEach((b) =>
        b.dataset.go === tab
          ? b.setAttribute("aria-current", "page")
          : b.removeAttribute("aria-current"),
      );
  }
  function every(ms, f) {
    const id = setInterval(f, ms);
    cleanup.push(() => clearInterval(id));
  }
  let sound = load("sound", true),
    ac;
  function beep(f, d = 0.06) {
    if (!sound) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(),
        g = ac.createGain();
      o.frequency.value = f;
      g.gain.setValueAtTime(0.06, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + d);
      o.connect(g).connect(ac.destination);
      o.start();
      o.stop(ac.currentTime + d);
    } catch {}
  }
  /* Warning sound for lessons and tests: plays on every mistake after the first 3 */
  const FREE_MISTAKES = 3;
  function warning() {
    if (!sound) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.16].forEach((d) => {
        const t = ac.currentTime + d,
          o = ac.createOscillator(),
          g = ac.createGain();
        o.type = "square";
        o.frequency.value = d ? 185 : 260;
        g.gain.setValueAtTime(0.11, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
        o.connect(g).connect(ac.destination);
        o.start(t);
        o.stop(t + 0.15);
      });
    } catch {}
  }
  function showSound() {
    $("#snd").textContent = "Sound: " + (sound ? "On" : "Off");
    $("#snd").setAttribute("aria-pressed", sound);
  }
  $("#snd").onclick = (e) => {
    sound = !sound;
    save("sound", sound);
    showSound();
    e.currentTarget.blur();
  };
  showSound();

  /* ---------- Keyboard ---------- */
  const FINGERS = [
    "Little finger",
    "Ring finger",
    "Middle finger",
    "Index finger",
    "",
    "Thumb",
  ];
  const ROWS = [
    ["`1234567890-=", "~!@#$%^&*()_+", "0012333321000"],
    ["qwertyuiop[]\\", "QWERTYUIOP{}|", "0123333210000"],
    ["asdfghjkl;'", 'ASDFGHJKL:"', "01233332100"],
    ["zxcvbnm,./", "ZXCVBNM<>?", "0123333210"],
  ];
  const KEY = { " ": { b: " ", f: 5 } };
  ROWS.forEach(([b, s, f], r) =>
    [...b].forEach((c, i) => {
      const left = i < (r === 0 ? 6 : 5);
      KEY[c] = { b: c, f: +f[i], left };
      KEY[s[i]] = { b: c, f: +f[i], left, shift: true };
    }),
  );
  const esc = (c) =>
    c.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  function keyboard() {
    const k = (c, l, x = "", f = 4) =>
      `<button tabindex="-1" class="key ${x}" data-k="${esc(c)}" style="background:var(--f${f === 4 ? 5 : f})">${esc(l)}</button>`;
    const row = (r) =>
      [...ROWS[r][0]].map((c) => k(c, c.toUpperCase(), "", KEY[c].f)).join("");
    return `<div class="kb" aria-hidden="true"><div class="row">${row(0)}${k("Backspace", "Back", "w")}</div><div class="row">${k("", "Tab", "w")}${row(1)}</div>
  <div class="row">${k("", "Caps", "w")}${row(2)}${k("", "Enter", "w")}</div><div class="row">${k("ShiftL", "Shift", "w")}${row(3)}${k("ShiftR", "Shift", "w")}</div>
  <div class="row">${k(" ", "Space", "space", 4)}</div></div>`;
  }
  const legend =
    '<div class="legend">' +
    [0, 1, 2, 3]
      .map(
        (i) =>
          `<span><i style="background:var(--f${i})"></i>${FINGERS[i]}</span>`,
      )
      .join("") +
    "</div>";
  let shiftTap = false;
  function hint(c) {
    const kb = $(".kb");
    if (!kb) return;
    kb.querySelectorAll(".next").forEach((e) => e.classList.remove("next"));
    const i = KEY[c];
    if (!i) return;
    const mark = (k) =>
      [...kb.querySelectorAll(".key")]
        .find((e) => e.dataset.k === k)
        ?.classList.add("next");
    mark(i.b);
    if (i.shift) mark(i.left ? "ShiftR" : "ShiftL");
    const t = $("#tip");
    if (t)
      t.textContent =
        c === " "
          ? "Press Space with your thumb"
          : `Press ${c} with your ${i.left ? "left" : "right"} ${FINGERS[i.f].toLowerCase()}` +
            (i.shift ? `, and hold ${i.left ? "right" : "left"} Shift` : "");
  }
  app.addEventListener("pointerdown", (e) => {
    const k = e.target.closest(".key");
    if (!k) return;
    e.preventDefault();
    let c = k.dataset.k;
    if (!c) return;
    if (c.startsWith("Shift")) {
      shiftTap = !shiftTap;
      app
        .querySelectorAll("[data-k^=Shift]")
        .forEach((b) => b.classList.toggle("on", shiftTap));
      return;
    }
    if (shiftTap && c.length === 1) {
      c = Object.keys(KEY).find((x) => KEY[x].b === c && KEY[x].shift) || c;
      shiftTap = false;
      app.querySelectorAll(".on").forEach((b) => b.classList.remove("on"));
    }
    onKey && onKey(c);
  });
  document.addEventListener("keydown", (e) => {
    if (!onKey || (e.ctrlKey && !e.altKey) || e.metaKey) return;
    if (e.key.length === 1 || e.key === "Backspace") {
      if (e.key === " " && document.activeElement?.closest("nav,.btns")) return;
      e.preventDefault();
      if (!e.repeat || e.key === "Backspace") onKey(e.key);
    }
  });

  /* ---------- Text typing (lessons, test, race) ---------- */
  function typeText({ text, strict, seconds, alarm, onProgress, onDone }) {
    const box = $(".text");
    let pos = 0,
      hits = 0,
      errors = 0,
      start = 0,
      over = false;
    const bad = new Set();
    /* Only a part of a long text is on the page at a time, so typing stays fast on old computers */
    const SIZE = 900;
    let base = 0;
    const draw = (b) => {
      base = b;
      box.innerHTML = [...text.slice(b, b + SIZE)]
        .map(
          (c, i) =>
            `<span class="${b + i < pos ? (bad.has(b + i) ? "no" : "ok") : ""}">${esc(c)}</span>`,
        )
        .join("");
    };
    const at = (p) => box.children[p - base];
    const slide = () => {
      if (pos < base)
        draw(pos > 200 ? text.lastIndexOf(" ", pos - 200) + 1 : 0);
      else if (pos - base > SIZE - 400 && base + SIZE < text.length) {
        let i = pos - base,
          lines = 0,
          y = box.children[i].offsetTop;
        while (i > 0) {
          const t = box.children[i - 1].offsetTop;
          if (t !== y) {
            if (++lines === 3) break;
            y = t;
          }
          i--;
        }
        draw(base + i);
      }
    };
    draw(0);
    const time = () => (start ? (performance.now() - start) / 1000 : 0);
    const stats = () => {
      const t = time(),
        right = pos - bad.size;
      return {
        wpm: t > 1 ? Math.round(right / 5 / (t / 60)) : 0,
        acc: hits + errors ? Math.round((hits / (hits + errors)) * 100) : 100,
        t,
        errors,
        pos,
      };
    };
    const paint = () => {
      const s = stats();
      if ($("#wpm")) $("#wpm").textContent = s.wpm;
      if ($("#acc")) $("#acc").textContent = s.acc + "%";
      if ($("#err")) {
        $("#err").textContent = errors;
        $("#err").parentNode.classList.toggle(
          "high",
          !!alarm && errors > FREE_MISTAKES,
        );
      }
      if ($("#bar"))
        $("#bar").style.width =
          Math.min(100, (seconds ? s.t / seconds : pos / text.length) * 100) +
          "%";
      if ($("#time")) {
        const v = Math.max(0, Math.ceil(seconds ? seconds - s.t : s.t));
        $("#time").textContent =
          Math.floor(v / 60) + ":" + String(v % 60).padStart(2, "0");
      }
    };
    const cur = () => {
      slide();
      const s = at(pos);
      s.className = "cur";
      box.scrollTop = Math.max(0, s.offsetTop - box.clientHeight / 2);
      hint(text[pos]);
    };
    const finish = () => {
      if (over) return;
      over = true;
      onKey = null;
      onDone(stats());
    };
    onKey = (c) => {
      if (over) return;
      if (c === "Backspace") {
        if (!strict && pos) {
          at(pos).className = "";
          pos--;
          bad.delete(pos);
          cur();
        }
        return;
      }
      if (!start) start = performance.now();
      if (c === text[pos]) {
        hits++;
        at(pos).className = "ok";
        pos++;
        beep(620, 0.03);
      } else {
        errors++;
        if (!alarm) beep(170, 0.12);
        else if (errors > FREE_MISTAKES) {
          warning();
          box.classList.remove("shake");
          void box.offsetWidth;
          box.classList.add("shake");
        }
        if (strict) {
          at(pos).classList.add("miss");
        } else {
          at(pos).className = "no";
          bad.add(pos);
          pos++;
        }
      }
      onProgress && onProgress(pos / text.length);
      paint();
      if (pos >= text.length) finish();
      else if (!at(pos).classList.contains("miss")) cur();
    };
    every(200, () => {
      if (over) return;
      paint();
      if (seconds && time() >= seconds) finish();
    });
    cur();
    paint();
    return {
      stop() {
        over = true;
        onKey = null;
      },
      stats,
    };
  }
  const statBar =
    '<div class="stats"><div>Speed (WPM)<b id="wpm">0</b></div><div>Accuracy<b id="acc">100%</b></div><div>Time<b id="time">0:00</b></div><div>Mistakes<b id="err">0</b></div></div><div class="prog"><i id="bar"></i></div>';
  function result(tab, top, title, msg, rows, btns) {
    screen(
      `<div class="card result"><div class="who">${student ? esc(student) : ""}</div><div class="big">${top}</div><h1>${title}</h1><p>${msg}</p><div class="stats">${rows.map(([a, b]) => `<div>${a}<b>${b}</b></div>`).join("")}</div><div class="btns"></div></div>`,
      tab,
    );
    if (String(top).includes("★★★")) confetti();
    scrollTo(0, 0);
    btns.forEach(([t, f], i) => {
      const b = document.createElement("button");
      b.className = "btn" + (i ? "" : " p");
      b.textContent = t;
      b.onclick = f;
      $(".btns").append(b);
    });
  }

  /* ---------- Student name and welcome ---------- */
  const SCORES = [
    "stars100",
    "rounds",
    "last",
    "lastTest",
    "best",
    "rain",
    "wins",
    "balloon",
    "cricket",
    "memory",
    "moon",
  ];
  const keycaps = (w, d = 0, step = 0.28) =>
    [...w]
      .map(
        (c, i) =>
          `<b style="background:var(--f${i % 5});animation-delay:${(i + d) * step}s">${esc(c)}</b>`,
      )
      .join("");
  function login() {
    student = null;
    save("active_student", null);
    const names = load("students", []);
    screen(
      `<section class="gate"><div class="gateart" aria-hidden="true"><div class="caps"><div class="dk"><b>D</b><b style="animation-delay:.28s">K</b></div><div>${keycaps("TYPING", 2)}</div></div><strong>DK Education Center</strong><span>Sainik Nagar, Bahadurgarh</span></div>
  <form class="gateform" autocomplete="off"><h1>What is your name?</h1><p>Your lessons, stars and scores are saved with your name.</p>
  <label for="nm">Student name</label><input id="nm" maxlength="30" placeholder="Type your full name" spellcheck="false"><div class="need" id="need" role="alert"></div>
  <button class="btn p">Enter</button>${names.length ? `<div id="old"><h2>Already practised here?</h2><div class="chips">${names.map((n, i) => `<span class="chip"><button type="button" data-n="${i}">${esc(n)}</button><button type="button" class="del" data-d="${i}" aria-label="Remove ${esc(n)}" title="Remove this name">&times;</button></span>`).join("")}</div></div>` : ""}</form></section>`,
      "login",
    );
    $(".gateform").onsubmit = (e) => {
      e.preventDefault();
      if (!enter($("#nm").value)) {
        $("#need").textContent = "Please type your name first.";
        $("#nm").focus();
      }
    };
    app
      .querySelectorAll("[data-n]")
      .forEach((b) => (b.onclick = () => enter(names[b.dataset.n])));
    app.querySelectorAll("[data-d]").forEach(
      (b) =>
        (b.onclick = () => {
          const n = names[b.dataset.d];
          $("#old").innerHTML =
            `<div class="sure" role="alertdialog" aria-label="Remove name"><b>Remove ${esc(n)}?</b><span>All stars and scores of this student will be deleted. This cannot be undone.</span><div class="btns"><button type="button" class="btn no" id="yes">Remove</button><button type="button" class="btn" id="keep">Cancel</button></div></div>`;
          $("#yes").onclick = () => {
            removeStudent(n);
            const savedStudent = load("active_student", null);
  if (savedStudent) {
    student = savedStudent;
    lastTest = load("lastTest", []);
    $("#who").textContent = savedStudent;
    home();
  } else {
    login();
  }
          };
          $("#keep").onclick = login;
          $("#keep").focus();
        }),
    );
    if (!touch) $("#nm").focus();
  }
  const wipe = (prefix) =>
    SCORES.forEach((k) => {
      try {
        localStorage.removeItem("dktype_" + prefix + k);
      } catch {}
    });
  function removeStudent(name) {
    wipe("@" + name.toLowerCase() + "_");
    wipe("");
    save(
      "students",
      load("students", []).filter((n) => n !== name),
    );
  }
  function enter(name) {
    name = name.trim().replace(/\s+/g, " ").slice(0, 30);
    if (!name) return false;
    const list = load("students", []);
    name = list.find((n) => n.toLowerCase() === name.toLowerCase()) || name;
    /* Scores made before names existed go to the first student */
    const before = list.length
      ? []
      : SCORES.map((k) => [k, load(k, null)]).filter((x) => x[1] !== null);
    save("students", [name, ...list.filter((n) => n !== name)].slice(0, 300));
    student = name;
    save("active_student", name);
    before.forEach(([k, v]) => save(k, v));
    wipe("");
    lastTest = load("lastTest", []);
    Object.keys(lastText).forEach((k) => delete lastText[k]);
    openLevel = null;
    $("#who").textContent = name;
    welcome();
    return true;
  }
  function welcome() {
    const back = Object.keys(load("stars100", {})).length > 0,
      plain = /^[\x20-\x7e]+$/.test(student);
    screen(
      `<section class="welcome"><p>${back ? "Welcome back" : "Welcome"}</p><h1 aria-label="${esc(student)}">${
        plain
          ? student
              .split(" ")
              .map(
                (w, i) =>
                  `<span class="caps" aria-hidden="true"><span>${keycaps(w.toUpperCase(), i * 4, 0.07)}</span></span>`,
              )
              .join("")
          : esc(student)
      }</h1><p>to <strong>DK Education Center</strong></p><p class="place">Sainik Nagar, Bahadurgarh</p><button class="btn p" id="begin">Start practice</button><div class="wait"><i></i></div></section>`,
      "login",
    );
    $("#begin").onclick = home;
    $("#begin").focus();
    confetti();
    later(5000, home);
  }
  $("#who").onclick = login;

  /* ---------- Home ---------- */
  const nextLesson = (st) =>
    Math.max(
      0,
      LESSONS.findIndex((l, i) => (st[i] || 0) < 2),
    );
  const dial = (m) =>
    `<svg class="dial" viewBox="0 0 100 100" aria-hidden="true"><rect x="43" y="2" width="14" height="10" rx="3" fill="#12303f"/><circle cx="50" cy="55" r="41" fill="#12303f"/><circle cx="50" cy="55" r="34" fill="#fff"/><circle cx="50" cy="55" r="17" fill="none" stroke="#ffc53d" stroke-width="34" stroke-dasharray="${(m / 20) * 106.8} 200" transform="rotate(-90 50 55)"/><path d="M50 55V28" stroke="#d6336c" stroke-width="4" stroke-linecap="round" transform="rotate(${m * 18} 50 55)"/><circle cx="50" cy="55" r="5" fill="#12303f"/></svg>`;
  function home() {
    const st = load("stars100", {}),
      v = Object.values(st),
      n = nextLesson(st),
      best = Math.max(0, ...Object.values(load("best", {})));
    const caps = (w, d) =>
      [...w]
        .map(
          (c, i) =>
            `<b style="background:var(--f${i % 5});animation-delay:${(i + d) * 0.28}s">${c}</b>`,
        )
        .join("");
    screen(
      `<section class="hero"><div><div class="hello">Hello, ${esc(student || "student")}</div><h1>Learn typing at DK Education Center</h1><p>100 lessons, timed tests and 6 games. Start with two keys and go up to full paragraphs.</p>
  <div class="btns"><button class="btn p" id="go">${v.length ? "Continue" : "Start"} lesson ${n + 1}</button><button class="btn" id="play">Play a game</button></div></div>
  <div class="caps" aria-hidden="true"><div class="dk"><b>D</b><b style="animation-delay:.28s">K</b></div><div>${caps("TYPING", 2)}</div></div></section>
  <div class="score"><div>Lessons finished<b>${v.length} <small>of 100</small></b></div><div>Stars earned<b>${v.reduce((a, b) => a + b, 0)} <small>of 300</small></b></div><div>Best test speed<b>${best} <small>WPM</small></b></div></div>
  <h2>Choose how to practise</h2><div class="ways">
  <button class="card way" data-to="lessons"><div class="scene lessonart" aria-hidden="true">${[..."ASDF"].map((c, i) => `<b style="background:var(--f${i})">${c}</b>`).join("")}</div><div><b>Lessons</b><span>Learn which finger presses each key.</span></div></button>
  <button class="card way" data-to="test"><div class="scene testart" aria-hidden="true">${dial(5)}</div><div><b>Typing Test</b><span>Check your speed from 1 to 20 minutes.</span></div></button>
  <button class="card way" data-to="games"><div class="scene track go" aria-hidden="true">${GAMES[3].art()}</div><div><b>Games</b><span>Race cars, play cricket and fly to the Moon.</span></div></button></div>`,
      "home",
    );
    $("#go").onclick = () => lesson(n);
    $("#play").onclick = () => PAGES.games();
    app.querySelectorAll("[data-to]").forEach(
      (b) =>
        (b.onclick = () => {
          PAGES[b.dataset.to]();
          scrollTo(0, 0);
        }),
    );
  }
  function confetti() {
    const c = ["#ffc53d", "#d6336c", "#2b8a3e", "#0b7285", "#8f83f0"];
    for (let i = 0; i < 45; i++) {
      const e = document.createElement("i");
      e.className = "conf";
      e.style.cssText = `left:${Math.random() * 100}%;background:${c[i % 5]};animation-delay:${Math.random() * 0.7}s`;
      document.body.append(e);
      setTimeout(() => e.remove(), 3800);
    }
  }

  /* ---------- Lessons ---------- */
  const goalFor = (i, round) => 5 + Math.floor(i * 0.35) + round * 2;
  let openLevel = null;
  const slideTo = (y) =>
    scrollTo({
      top: y,
      behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
        ? "auto"
        : "smooth",
    });
  function lessons() {
    const st = load("stars100", {}),
      next = nextLesson(st);
    if (openLevel === null) openLevel = Math.floor(next / 10);
    const count = (v) =>
      LESSONS.slice(v * 10, v * 10 + 10).filter((l, j) => st[v * 10 + j])
        .length;
    screen(
      `<h1>100 typing lessons</h1><p>Each lesson is a little harder, and the text is new every time you open it.</p>
  <div class="btns"><button class="btn p" id="go">${Object.keys(st).length ? "Continue" : "Start"} lesson ${next + 1}</button></div>
  <div class="levels10">${LEVELS.map(([name], v) => `<button class="level" data-v="${v}" aria-pressed="${v === openLevel}" style="background:var(--f${v % 5});--p:${count(v) * 10}%">Level ${v + 1}<b>${name}</b><i></i></button>`).join("")}</div>
  <section id="lv"><div class="lvhead"><div><h2 tabindex="-1">Level ${openLevel + 1}: ${LEVELS[openLevel][0]}</h2><p>Now click a lesson to start.</p></div><button class="btn" id="up">Change level</button></div><div class="grid">${LESSONS.slice(
    openLevel * 10,
    openLevel * 10 + 10,
  )
    .map((l, j) => {
      const i = openLevel * 10 + j,
        s = st[i] || 0;
      return `<button class="card ${s ? "done" : i === next ? "next" : ""}" data-l="${i}"><span>Lesson ${i + 1}</span><b>${l.name}</b><span class="stars" aria-label="${s} of 3 stars">${"★".repeat(s)}${"☆".repeat(3 - s)}</span></button>`;
    })
    .join("")}</div></section>`,
      "lessons",
    );
    $("#go").onclick = () => lesson(next);
    app.querySelectorAll("[data-v]").forEach(
      (b) =>
        (b.onclick = () => {
          openLevel = +b.dataset.v;
          const y = scrollY;
          lessons();
          scrollTo(0, y);
          /* Move the page up so the lessons of this level are in front */
          const s = $("#lv");
          s.classList.add("open");
          $("h2", s).focus({ preventScroll: true });
          slideTo(s.getBoundingClientRect().top + scrollY - 8);
        }),
    );
    $("#up").onclick = () => slideTo(0);
    app
      .querySelectorAll("[data-l]")
      .forEach((b) => (b.onclick = () => lesson(+b.dataset.l)));
  }
  const lastText = {};
  function lessonText(i, round = 0) {
    const l = LESSONS[i],
      old = lastText[i] || load("last", {})[i] || [];
    const parts = make(l.unit, Math.round(l.count * (1 + round * 0.15)), old);
    lastText[i] = parts;
    const all = load("last", {});
    all[i] = parts;
    save("last", all);
    return parts.join(" ");
  }
  function lesson(i) {
    openLevel = Math.floor(i / 10);
    const round = Math.min(5, load("rounds", {})[i] || 0),
      goal = goalFor(i, round);
    screen(
      `<h1>Lesson ${i + 1}: ${LESSONS[i].name}</h1><p>Round ${round + 1}. Goal for 3 stars: ${goal} WPM with 95% accuracy. After 3 mistakes you will hear a warning sound.</p>${statBar}<div class="text"></div><div class="tip" id="tip"></div>${keyboard()}${legend}<div class="btns"><button class="btn" id="new">New text</button><button class="btn" id="back">All lessons</button></div>`,
      "lessons",
    );
    $("#back").onclick = lessons;
    $("#new").onclick = () => lesson(i);
    document.activeElement?.blur();
    scrollTo(0, 0);
    typeText({
      text: lessonText(i, round),
      strict: true,
      alarm: true,
      onDone: (s) => {
        const n = s.acc >= 95 && s.wpm >= goal ? 3 : s.acc >= 85 ? 2 : 1,
          st = load("stars100", {});
        st[i] = Math.max(st[i] || 0, n);
        save("stars100", st);
        beep(880, 0.25);
        if (n === 3) {
          const r = load("rounds", {});
          r[i] = Math.min(5, round + 1);
          save("rounds", r);
        }
        const b = [
          ["Practise again", () => lesson(i)],
          ["All lessons", lessons],
        ];
        if (LESSONS[i + 1])
          b.splice(n > 1 ? 0 : 1, 0, ["Next lesson", () => lesson(i + 1)]);
        const msg =
          n === 3
            ? "Goal reached! If you repeat this lesson, it will be longer and faster."
            : s.acc < 95
              ? "Go slowly and press the right key. Reach 95% accuracy first."
              : `Your accuracy is great. Now try to reach ${goal} WPM.`;
        result(
          "lessons",
          "★".repeat(n) + "☆".repeat(3 - n),
          ["", "Good start!", "Well done!", "Excellent!"][n],
          msg,
          [
            ["Speed (WPM)", s.wpm],
            ["Accuracy", s.acc + "%"],
            ["Mistakes", s.errors],
          ],
          b,
        );
      },
    });
  }
  /* ---------- Test ---------- */
  function test() {
    const best = load("best", {});
    screen(
      `<h1>Typing test</h1><p>Choose the time. The text is new every time. The clock starts when you press the first key. You can use Backspace to fix mistakes. After 3 mistakes you will hear a warning sound.</p><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,270px),1fr))">${[1, 2, 5, 10, 15, 20].map((m) => `<button class="card time" data-m="${m}">${dial(m)}<div><b>${m} minute${m > 1 ? "s" : ""}</b><span>Best: ${best[m] ? best[m] + " WPM" : "not tried yet"}</span></div></button>`).join("")}</div>`,
      "test",
    );
    app
      .querySelectorAll("[data-m]")
      .forEach((b) => (b.onclick = () => runTest(+b.dataset.m)));
  }
  const testUnit = either(sentence, sentence, longS, said, ask);
  let lastTest = load("lastTest", []);
  function runTest(m) {
    const parts = make(testUnit, Math.ceil(m * 14), lastTest);
    lastTest = [...parts, ...lastTest].slice(0, 600);
    save("lastTest", lastTest);
    const text = parts.join(" ");
    screen(
      `<h1>${m} minute test</h1>${statBar}<div class="text"></div>${touch ? keyboard() : ""}<div class="btns"><button class="btn" id="again">New text</button><button class="btn" id="back">Change time</button></div>`,
      "test",
    );
    $("#back").onclick = test;
    $("#again").onclick = () => runTest(m);
    document.activeElement?.blur();
    typeText({
      text,
      seconds: m * 60,
      alarm: true,
      onDone: (s) => {
        const best = load("best", {}),
          rec = s.wpm > (best[m] || 0);
        if (rec) {
          best[m] = s.wpm;
          save("best", best);
        }
        beep(880, 0.25);
        result(
          "test",
          s.wpm + " WPM",
          rec ? "New best score!" : "Test complete",
          s.acc < 90
            ? "Slow down a little. Accuracy comes first, then speed."
            : "Good accuracy. Keep practising to go faster.",
          [
            ["Accuracy", s.acc + "%"],
            ["Mistakes", s.errors],
            ["Keys typed", s.pos],
          ],
          [
            ["Try again", () => runTest(m)],
            ["Change time", test],
          ],
        );
      },
    });
  }

  /* ---------- Games ---------- */
  const man = (shirt, kind) =>
    `<svg viewBox="0 0 70 100" aria-hidden="true"><rect x="19" y="56" width="8" height="36" rx="3" fill="#fff"/><rect x="31" y="56" width="8" height="36" rx="3" fill="#e6edf1"/><path d="M17 90h12v5H17zM31 90h12v5H31z" fill="#29323a"/><rect x="18" y="27" width="22" height="33" rx="8" fill="${shirt}"/><circle cx="29" cy="16" r="9.5" fill="#c68a5c"/>${
      kind === "bat"
        ? `<path d="M18 16a11 11 0 0 1 22 0h7v3H18z" fill="#1c4f9c"/><g class="bat"><path d="M31 35l15 14" stroke="#c68a5c" stroke-width="6" stroke-linecap="round"/><rect x="43" y="45" width="8" height="40" rx="3" fill="#e2b36b" transform="rotate(-18 46 48)"/></g>`
        : `<path d="M19 13a10 10 0 0 1 20 0z" fill="#8d1f33"/><path d="M12 13h9v3h-9z" fill="#8d1f33"/><path d="M24 33L12 12M35 34l8 16" stroke="#c68a5c" stroke-width="6" stroke-linecap="round"/>`
    }</svg>`;
  const stumps =
    '<svg viewBox="0 0 24 50" aria-hidden="true"><path d="M4 4v44M12 4v44M20 4v44" stroke="#f0c987" stroke-width="3.5"/><path d="M3 3h18" stroke="#b5803c" stroke-width="3"/></svg>';
  const rocketArt =
    '<svg viewBox="0 0 60 120" aria-hidden="true"><path class="flame" d="M20 84c0 14 5 20 10 32 5-12 10-18 10-32z" fill="#ff9a3c"/><path d="M16 56L4 82l14-4zM44 56l12 26-14-4z" fill="#d6336c"/><path d="M30 2c14 14 18 34 14 82H16C12 36 16 16 30 2z" fill="#f4fafc"/><path d="M30 2c6 6 10 13 12 20H18c2-7 6-14 12-20z" fill="#d6336c"/><circle cx="30" cy="42" r="8" fill="#0b7285"/><circle cx="30" cy="42" r="5" fill="#bfe6f5"/></svg>';
  const stars = Array.from(
    { length: 26 },
    (_, i) =>
      `<i class="star" style="left:${(i * i * 17 + i * 29 + 5) % 98}%;top:${(i * i * 11 + i * 7 + 3) % 61}%"></i>`,
  ).join("");
  const balloonArt = (c, i, style = "") =>
    `<div class="balloon b${i % 5}" style="${style}">${c}</div>`;
  const field = `<div class="stand"></div><div class="pitch"></div><div class="stump">${stumps}</div><div class="batsman">${man("#2f7fd1", "bat")}</div><div class="bowler">${man("#d6455f", "ball")}</div>`;
  const GAMES = [
    {
      name: "Balloon Pop",
      text: "Press the letter on each balloon before it flies away. Best game for beginners.",
      label: "Best score",
      key: "balloon",
      subs: ["Home row", "All letters", "Letters + numbers"],
      run: (l) => balloons(l),
      cls: "air",
      art: () =>
        [
          ["f", 8, 30],
          ["j", 27, 80],
          ["a", 46, 22],
          ["k", 64, 74],
          ["s", 82, 34],
        ]
          .map(([c, x, y], i) =>
            balloonArt(
              c,
              i,
              `left:${x}%;top:${y}px;animation-delay:-${i * 0.7}s`,
            ),
          )
          .join(""),
    },
    {
      name: "Word Rain",
      text: "Type each word before it touches the grass. You have 3 lives.",
      label: "Best score",
      key: "rain",
      subs: ["Short words", "Medium words", "Long words"],
      run: (l) => rain(l),
      cls: "rainy",
      art: () =>
        [
          ["cat", 6, 0],
          ["school", 24, -3.2],
          ["happy", 52, -1.5],
          ["river", 74, -4.4],
          ["book", 40, -5.4],
        ]
          .map(
            ([w, x, d]) =>
              `<i style="left:${x}%;animation-delay:${d}s">${w}</i>`,
          )
          .join("") +
        '<svg class="cloud" viewBox="0 0 400 60" preserveAspectRatio="none"><path d="M0 0h400v26c-14 16-40 16-52 4-14 20-50 20-64 2-16 18-52 18-66 0-14 20-52 20-66 2-16 16-50 16-62-2-14 18-48 18-60 0-10 8-22 6-30-2z" fill="#f4fafc"/></svg>',
    },
    {
      name: "Typing Cricket",
      text: "Type the word before the ball reaches the bat. Type faster to hit a four or a six.",
      label: "Best runs",
      key: "cricket",
      subs: ["Slow ball", "Medium ball", "Fast ball"],
      run: (l) => cricket(l),
      cls: "ground",
      art: () =>
        field + '<div class="ball" style="left:52%;bottom:46px"></div>',
    },
    {
      name: "Car Race",
      text: "Type the sentences to drive your car and beat the computer.",
      label: "Races won",
      key: "wins",
      subs: ["10 WPM", "20 WPM", "35 WPM"],
      run: (l) => race(l),
      cls: "track go",
      art: () =>
        `<svg class="hills" viewBox="0 0 400 60" preserveAspectRatio="none"><path d="M0 60V34c40-30 80-30 120 0 40-40 100-40 140 0 40-26 90-30 140 4v22z" fill="#5fae6e"/></svg><div class="asphalt"></div><div class="c c1">${car("#e8475f", "#a92239")}</div><div class="c c2">${car("#ffc53d", "#d99400")}</div>`,
    },
    {
      name: "Rocket to Moon",
      text: "Every letter lifts your rocket. Reach the Moon before 60 seconds are over.",
      label: "Moon landings",
      key: "moon",
      subs: ["12 WPM", "22 WPM", "36 WPM"],
      run: (l) => rocket(l),
      cls: "space",
      art: () =>
        stars +
        `<div class="moon"></div><div class="rocket">${rocketArt}</div>`,
    },
    {
      name: "Memory Words",
      text: "Look at the word, remember it, and type it after it hides. Words get longer.",
      label: "Best score",
      key: "memory",
      subs: ["See for 3 sec", "See for 2 sec", "See for 1 sec"],
      run: (l) => memory(l),
      cls: "mind",
      art: () =>
        '<div class="tiles">' +
        ["t", "r", "?", "?"]
          .map((c) => `<b class="${c === "?" ? "" : "full"}">${c}</b>`)
          .join("") +
        "</div>",
    },
  ];
  function games() {
    screen(
      `<h1>Typing games</h1><p>Pick a game, then choose your level to start.</p><div class="games">${GAMES.map(
        (
          g,
          n,
        ) => `<section class="game"><div class="scene ${g.cls}" aria-hidden="true">${g.art()}</div>
  <div class="info"><h2>${g.name}</h2><p>${g.text}</p><div class="best">${g.label} <b>${load(g.key, 0)}</b></div><div class="levels">${["Easy", "Medium", "Hard"].map((t, i) => `<button class="lvl l${i}" data-n="${n}" data-i="${i}"><b>${t}</b><span>${g.subs[i]}</span></button>`).join("")}</div></div></section>`,
      ).join("")}</div>`,
      "games",
    );
    app.querySelectorAll(".lvl").forEach(
      (b) =>
        (b.onclick = () => {
          GAMES[b.dataset.n].run(+b.dataset.i);
          scrollTo(0, 0);
        }),
    );
  }
  /* Shared parts for the games */
  function gameScreen(name, help, stats, cls, art, word) {
    screen(
      `<h1>${name}</h1><p>${help}</p><div class="stats">${stats.map(([t, id, v]) => `<div>${t}<b id="${id}">${v}</b></div>`).join("")}</div><div class="sky ${cls}">${art}</div>${word ? '<div class="type" aria-live="off"></div>' : ""}${touch ? keyboard() : ""}<div class="btns"><button class="btn" id="back">Leave game</button></div>`,
      "games",
    );
    $("#back").onclick = games;
    document.activeElement?.blur();
    return $(".sky");
  }
  function loop(f) {
    let prev = 0,
      id,
      on = true;
    cleanup.push(() => {
      on = false;
      cancelAnimationFrame(id);
    });
    const g = (now) => {
      const dt = Math.min(0.05, prev ? (now - prev) / 1000 : 0);
      prev = now;
      f(dt);
      if (on) id = requestAnimationFrame(g);
    };
    id = requestAnimationFrame(g);
  }
  function later(ms, f) {
    const id = setTimeout(f, ms);
    cleanup.push(() => clearTimeout(id));
  }
  function fresh(list) {
    let seen = [];
    return () => {
      let w,
        n = 0;
      do w = pick(list);
      while (seen.includes(w) && n++ < 40);
      seen = [w, ...seen].slice(0, 40);
      return w;
    };
  }
  function typeWord(w, done, step) {
    const el = $(".type");
    let n = 0;
    const paint = () =>
      (el.innerHTML = [...w]
        .map(
          (c, i) =>
            `<span class="${i < n ? "ok" : i === n ? "cur" : ""}">${c}</span>`,
        )
        .join(""));
    paint();
    onKey = (c) => {
      if (c.length > 1) return;
      if (c.toLowerCase() !== w[n]) {
        beep(170, 0.1);
        return;
      }
      n++;
      beep(620, 0.03);
      paint();
      if (n === w.length) onKey = null;
      if (step) step();
      if (n === w.length) done();
    };
  }
  function gameOver(key, score, top, title, msg, rows, again) {
    const rec = score > load(key, 0);
    if (rec) save(key, score);
    result("games", top, rec ? "New best score!" : title, msg, rows, [
      ["Play again", again],
      ["All games", games],
    ]);
  }
  function balloons(level) {
    const sky = gameScreen(
      "Balloon Pop",
      "Press the letter you see on a balloon.",
      [
        ["Score", "score", 0],
        ["Lives", "lives", 5],
      ],
      "air",
      "",
      false,
    );
    const set = [...["asdfghjkl", ABC, ABC + "23456789"][level]];
    let list = [],
      score = 0,
      lives = 5,
      popped = 0,
      wait = 0,
      k = 0;
    onKey = (c) => {
      const b = list.find((x) => x.c === c.toLowerCase());
      if (!b) {
        beep(170, 0.1);
        return;
      }
      list = list.filter((x) => x !== b);
      b.el.classList.add("pop");
      later(220, () => b.el.remove());
      popped++;
      score += 10;
      $("#score").textContent = score;
      beep(880, 0.09);
    };
    loop((dt) => {
      wait -= dt;
      if (wait <= 0 || !list.length) {
        const free = set.filter((c) => !list.some((b) => b.c === c)),
          H = sky.clientHeight,
          W = sky.clientWidth,
          lanes = Math.max(2, Math.floor(W / 76));
        const open = Array.from({ length: lanes }, (_, i) => i).filter(
          (i) => !list.some((b) => b.lane === i && b.y > H - 100),
        );
        if (free.length && open.length) {
          const c = pick(free),
            lane = pick(open);
          sky.insertAdjacentHTML("beforeend", balloonArt(c, k++));
          list.push({
            c,
            lane,
            x: (lane * W) / lanes + 8,
            y: H,
            el: sky.lastElementChild,
          });
        }
        wait = Math.max(0.5, [1.5, 1.1, 0.8][level] - popped * 0.008);
      }
      const v = [45, 58, 78][level] + popped * 0.5;
      for (const b of [...list]) {
        b.y -= v * dt;
        b.el.style.transform = `translate(${b.x}px,${b.y}px)`;
        if (b.y < -90) {
          b.el.remove();
          list = list.filter((x) => x !== b);
          lives--;
          $("#lives").textContent = lives;
          beep(120, 0.25);
        }
      }
      if (lives <= 0)
        gameOver(
          "balloon",
          score,
          score,
          "Game over",
          "Try to press each letter without looking at the keyboard.",
          [["Balloons popped", popped]],
          () => balloons(level),
        );
    });
  }
  function cricket(level) {
    const sky = gameScreen(
      "Typing Cricket",
      "3 overs, 3 wickets. Type the word fast to score more runs.",
      [
        ["Runs", "runs", 0],
        ["Wickets", "wk", "0/3"],
        ["Balls left", "balls", 18],
      ],
      "ground",
      field +
        '<div class="ball" id="ball"></div><div class="shout" id="shout"></div>',
      true,
    );
    const next = fresh(
      ALLWORDS.filter((w) =>
        level === 0
          ? w.length > 1 && w.length < 5
          : level === 1
            ? w.length > 2 && w.length < 7
            : w.length > 4 && w.length < 11,
      ),
    );
    let runs = 0,
      out = 0,
      left = 18,
      p = 0,
      time = 1,
      live = false,
      sixes = 0,
      fours = 0;
    const ball = $("#ball"),
      shout = $("#shout");
    const place = () => {
      const start = sky.clientWidth * 0.82,
        end = sky.clientWidth * 0.2 + 26;
      ball.style.transform = `translate(${start + (end - start) * p}px,${-(p < 0.65 ? 95 - (95 * p) / 0.65 : Math.sin(((p - 0.65) / 0.35) * Math.PI * 0.6) * 38)}px)`;
    };
    const bowl = () => {
      if (out >= 3 || left <= 0)
        return gameOver(
          "cricket",
          runs,
          runs + " runs",
          out >= 3 ? "All out!" : "Innings complete",
          "Type each word early to hit more fours and sixes.",
          [
            ["Sixes", sixes],
            ["Fours", fours],
            ["Wickets", out],
          ],
          () => cricket(level),
        );
      const w = next();
      left--;
      $("#balls").textContent = left;
      shout.textContent = "";
      ball.className = "ball";
      p = 0;
      time = 1 + w.length * [1.2, 0.7, 0.42][level];
      live = true;
      place();
      typeWord(w, () => {
        live = false;
        const r = p < 0.45 ? 6 : p < 0.65 ? 4 : p < 0.85 ? 2 : 1;
        runs += r;
        if (r === 6) sixes++;
        if (r === 4) fours++;
        $("#runs").textContent = runs;
        shout.textContent =
          r === 6 ? "SIX!" : r === 4 ? "FOUR!" : r + (r > 1 ? " runs" : " run");
        beep(r > 3 ? 990 : 760, 0.25);
        sky.classList.add("hit");
        ball.classList.add("fly");
        ball.style.transform = `translate(${sky.clientWidth * (r === 6 ? 1.05 : r === 4 ? 1 : 0.6)}px,${r === 6 ? -330 : r === 4 ? -60 : -10}px)`;
        later(400, () => sky.classList.remove("hit"));
        later(1200, bowl);
      });
    };
    $(".type").textContent = "Get ready";
    ball.style.opacity = 0;
    later(1300, () => {
      ball.style.opacity = "";
      bowl();
    });
    loop((dt) => {
      if (!live) return;
      p += dt / time;
      if (p >= 1) {
        p = 1;
        live = false;
        onKey = null;
        out++;
        $("#wk").textContent = out + "/3";
        shout.textContent = "OUT!";
        beep(120, 0.4);
        later(1300, bowl);
      }
      place();
    });
  }
  function rocket(level) {
    const sky = gameScreen(
      "Rocket to Moon",
      "The fuel clock starts with your first key.",
      [
        ["Fuel", "fuel", "60 sec"],
        ["Distance", "dist", "0%"],
      ],
      "space",
      stars +
        `<div class="moon"></div><div class="rocket" id="rk">${rocketArt}</div>`,
      true,
    );
    const goal = [60, 110, 180][level],
      next = fresh(
        ALLWORDS.filter((w) =>
          level === 0
            ? w.length > 1 && w.length < 5
            : level === 1
              ? w.length > 2 && w.length < 7
              : w.length > 3 && w.length < 10,
        ),
      );
    let keys = 0,
      t = 0,
      began = 0,
      going = false,
      over = false;
    const rk = $("#rk");
    const end = (won) => {
      over = true;
      onKey = null;
      going = false;
      const s = Math.max(1, t),
        rows = [
          ["Speed (WPM)", Math.round(keys / 5 / (s / 60))],
          ["Time", Math.round(s) + " sec"],
          ["Distance", Math.min(100, Math.round((keys / goal) * 100)) + "%"],
        ];
      if (won) save("moon", load("moon", 0) + 1);
      beep(won ? 990 : 150, 0.4);
      $(".type").textContent = won ? "You reached the Moon!" : "Fuel is over";
      later(1200, () =>
        result(
          "games",
          won ? "★★★" : "★☆☆",
          won ? "Moon landing complete!" : "So close!",
          won
            ? "Try a harder level next."
            : "Try again. Steady typing keeps the rocket moving.",
          rows,
          [
            ["Fly again", () => rocket(level)],
            ["All games", games],
          ],
        ),
      );
    };
    const word = () =>
      typeWord(
        next(),
        () => {
          if (!over) word();
        },
        () => {
          if (!going) {
            going = true;
            began = performance.now();
            sky.classList.add("lift");
          }
          keys++;
          const d = Math.min(1, keys / goal);
          $("#dist").textContent = Math.round(d * 100) + "%";
          rk.style.transform = `translate(-50%,${-d * (sky.clientHeight - rk.offsetHeight - 70)}px)`;
          if (keys >= goal) end(true);
        },
      );
    word();
    every(100, () => {
      if (!going) return;
      t = (performance.now() - began) / 1000;
      $("#fuel").textContent = Math.max(0, Math.ceil(60 - t)) + " sec";
      if (t >= 60) end(false);
    });
  }
  function memory(level) {
    gameScreen(
      "Memory Words",
      "Remember the word, then type it when it hides. One wrong letter costs a life.",
      [
        ["Score", "score", 0],
        ["Lives", "lives", 3],
        ["Letters", "len", 0],
      ],
      "mind",
      '<div class="note" id="note"></div><div class="tiles"></div>',
      false,
    );
    let score = 0,
      lives = 3,
      done = 0,
      seen = [];
    const tiles = $(".tiles"),
      note = $("#note");
    const show = (w, n, bad) =>
      (tiles.innerHTML = [...w]
        .map(
          (c, i) =>
            `<b class="${i < n ? "full" : ""}${i === bad ? " bad" : ""}">${i < n ? c : ""}</b>`,
        )
        .join(""));
    const turn = () => {
      if (lives <= 0)
        return gameOver(
          "memory",
          score,
          score,
          "Game over",
          "Say the spelling in your mind while you look at the word.",
          [["Words remembered", done]],
          () => memory(level),
        );
      const len = Math.min(12, [3, 4, 5][level] + Math.floor(done / 3));
      let list = ALLWORDS.filter((w) => w.length === len && !seen.includes(w));
      if (!list.length)
        list = ALLWORDS.filter((w) => w.length >= len - 2 && w.length <= len);
      const w = pick(list);
      seen.push(w);
      $("#len").textContent = w.length;
      note.textContent = "Remember this word";
      show(w, w.length);
      onKey = null;
      later([3000, 2000, 1100][level] + (w.length - 3) * 120, () => {
        let n = 0;
        note.textContent = "Now type it";
        show(w, 0);
        beep(520, 0.08);
        onKey = (c) => {
          if (c.length > 1) return;
          if (c.toLowerCase() !== w[n]) {
            onKey = null;
            lives--;
            $("#lives").textContent = lives;
            note.textContent = "The word was";
            show(w, w.length, n);
            beep(130, 0.3);
            return later(1900, turn);
          }
          n++;
          beep(620, 0.03);
          show(w, n);
          if (n === w.length) {
            onKey = null;
            done++;
            score += w.length * 10;
            $("#score").textContent = score;
            note.textContent = "Correct!";
            beep(900, 0.15);
            later(800, turn);
          }
        };
      });
    };
    turn();
  }
  function rain(level) {
    screen(
      `<h1>Word Rain</h1><div class="stats"><div>Score<b id="score">0</b></div><div>Lives<b id="lives">3</b></div><div>Speed level<b id="lv">1</b></div></div><div class="sky"></div>${touch ? keyboard() : ""}<div class="btns"><button class="btn" id="back">Leave game</button></div>`,
      "games",
    );
    $("#back").onclick = games;
    document.activeElement?.blur();
    const sky = $(".sky"),
      pool = ALLWORDS.filter((w) =>
        level === 0
          ? w.length > 1 && w.length < 5
          : level === 1
            ? w.length > 2 && w.length < 7
            : w.length > 4,
      );
    let drops = [],
      target = null,
      score = 0,
      lives = 3,
      done = 0,
      wait = 0,
      prev = 0,
      raf;
    const lv = () => 1 + Math.floor(done / 8);
    const paint = () => {
      $("#score").textContent = score;
      $("#lives").textContent = lives;
      $("#lv").textContent = lv();
    };
    const add = () => {
      const free = pool.filter((w) => !drops.some((d) => d.w[0] === w[0]));
      if (!free.length) return;
      const w = pick(free),
        el = document.createElement("div");
      el.className = "drop";
      el.textContent = w;
      sky.append(el);
      drops.push({
        w,
        n: 0,
        el,
        y: -34,
        x: Math.random() * Math.max(0, sky.clientWidth - el.offsetWidth),
      });
    };
    const kill = (d) => {
      d.el.remove();
      drops = drops.filter((x) => x !== d);
      if (target === d) target = null;
    };
    onKey = (c) => {
      c = c.toLowerCase();
      if (c === "backspace") {
        if (target) {
          target.n = 0;
          target.el.textContent = target.w;
          target.el.classList.remove("t");
          target = null;
        }
        return;
      }
      if (!target) target = drops.find((d) => d.w[0] === c) || null;
      if (!target || target.w[target.n] !== c) {
        beep(170, 0.1);
        return;
      }
      const t = target;
      t.n++;
      t.el.classList.add("t");
      t.el.innerHTML = `<em>${t.w.slice(0, t.n)}</em>${t.w.slice(t.n)}`;
      beep(620, 0.03);
      if (t.n === t.w.length) {
        score += t.w.length * 10;
        done++;
        kill(t);
        beep(880, 0.12);
        paint();
      }
    };
    const frame = (now) => {
      const dt = Math.min(0.05, prev ? (now - prev) / 1000 : 0);
      prev = now;
      wait -= dt;
      if (wait <= 0 || !drops.length) {
        add();
        wait = Math.max(1, [3, 2.5, 2.2][level] - lv() * 0.15);
      }
      const v = [24, 34, 42][level] + lv() * 4,
        floor = sky.clientHeight * 0.82 - 34;
      for (const d of [...drops]) {
        d.y += v * dt;
        d.el.style.transform = `translate(${d.x}px,${d.y}px)`;
        if (d.y >= floor) {
          kill(d);
          lives--;
          beep(120, 0.3);
          paint();
        }
      }
      if (lives <= 0) {
        const rec = score > load("rain", 0);
        if (rec) save("rain", score);
        return result(
          "games",
          score,
          rec ? "New best score!" : "Game over",
          "Every word you type makes your fingers faster.",
          [
            ["Words typed", done],
            ["Speed level", lv()],
          ],
          [
            ["Play again", () => rain(level)],
            ["All games", games],
          ],
        );
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    cleanup.push(() => cancelAnimationFrame(raf));
  }
  const wheel = (x) =>
    `<g class="wheel"><circle cx="${x}" cy="44" r="11" fill="#15191d"/><circle cx="${x}" cy="44" r="6.5" fill="#dfe6ea"/><path d="M${x} 38v12M${x - 6} 44h12M${x - 4.2} 39.8l8.4 8.4M${x + 4.2} 39.8l-8.4 8.4" stroke="#6b7780" stroke-width="1.6"/></g>`;
  const car = (paint, shade) => `<svg viewBox="0 0 128 56" aria-hidden="true">
<path d="M4 20h13l3 7H7z" fill="${shade}"/><path d="M5 42c-2-9 0-16 8-18l20-3C41 10 49 5 63 5c15 0 24 6 33 16 15 1 25 5 28 12 1 4 1 7-1 9z" fill="${paint}"/>
<path d="M5 36h119c0 3 0 5-1 6H5c-1-2-1-4 0-6z" fill="${shade}"/>
<path d="M41 21c5-7 11-11 19-11v11z" fill="#cdeefa"/><path d="M64 10c10 0 17 4 23 11H64z" fill="#cdeefa"/><path d="M71 11l8 10h5C80 16 76 13 71 11z" fill="#fff" opacity=".7"/>
<path d="M62 22v17M88 23c1 6 0 11-3 16" stroke="${shade}" stroke-width="1.6" fill="none"/><rect x="66" y="25" width="8" height="2.4" rx="1.2" fill="${shade}"/>
<path d="M112 26c6 1 9 3 11 6h-9c-2-1-3-3-2-6z" fill="#fff6c9"/><path d="M5 28h6v5H4z" fill="#ff5a4f"/>
<path d="M17 43a13 13 0 0 1 26 0zM86 43a13 13 0 0 1 26 0z" fill="#29323a"/>${wheel(30)}${wheel(99)}</svg>`;
  function race(level) {
    const cpu = [10, 20, 35][level],
      text = make(sentence, 3).join(" ");
    screen(
      `<h1>Car Race</h1><p>The computer drives at ${cpu} words per minute. The race starts with your first key.</p><div class="road"><div class="lane"><div id="me">You${car("#ffc53d", "#d99400")}</div></div><div class="lane"><div id="cpu">Computer${car("#e8475f", "#a92239")}</div></div></div>${statBar}<div class="text"></div>${touch ? keyboard() : ""}<div class="btns"><button class="btn" id="back">Leave game</button></div>`,
      "games",
    );
    $("#back").onclick = games;
    document.activeElement?.blur();
    const move = (id, p) => {
      const e = $(id);
      e.style.transform = `translateX(${Math.min(1, p) * (e.parentNode.clientWidth - e.offsetWidth - 20)}px)`;
    };
    const end = (won, s) => {
      if (won) save("wins", load("wins", 0) + 1);
      beep(won ? 880 : 170, 0.3);
      result(
        "games",
        won ? "★★★" : "★☆☆",
        won ? "You won the race!" : "The computer won this time",
        won
          ? "Try a harder level next."
          : "Try again. Fewer mistakes will make you faster.",
        [
          ["Speed (WPM)", s.wpm],
          ["Accuracy", s.acc + "%"],
        ],
        [
          ["Race again", () => race(level)],
          ["All games", games],
        ],
      );
    };
    const t = typeText({
      text,
      strict: true,
      onProgress: (p) => {
        $(".road").classList.add("go");
        move("#me", p);
      },
      onDone: (s) => end(true, s),
    });
    every(100, () => {
      const s = t.stats(),
        p = ((s.t / 60) * cpu * 5) / text.length;
      move("#cpu", p);
      if (p >= 1) {
        t.stop();
        end(false, s);
      }
    });
  }

  const PAGES = { home, lessons, test, games };
  document
    .querySelectorAll("nav [data-go]")
    .forEach((b) => (b.onclick = () => PAGES[b.dataset.go]()));
  const savedStudent = load("active_student", null);
  if (savedStudent) {
    student = savedStudent;
    lastTest = load("lastTest", []);
    $("#who").textContent = savedStudent;
    home();
  } else {
    login();
  }
}

export default function TypingTutorApp() {
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;
    initTypingTutor();
  }, []);

  return (
    <div className="typing-tutor-root">
      <div
        style={{
          background: "#0f172a",
          color: "#e2e8f0",
          padding: "6px 16px",
          fontSize: "13px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
        className="no-print"
      >
        <Link
          href="/"
          style={{ color: "#93c5fd", textDecoration: "none", fontWeight: 600 }}
        >
          ← Back to DK Internet Point
        </Link>
        <span style={{ opacity: 0.8 }}>
          Free Online Tool • dkinternetpoint.com
        </span>
      </div>

      <div className="typing-tutor-main">
        <header>
          <div className="bar">
            <div className="brand">
              <i>DK</i>
              <div>
                DK Education Center
                <small>Sainik Nagar, Bahadurgarh</small>
              </div>
            </div>
            <nav>
              <button type="button" data-go="home">
                Home
              </button>
              <button type="button" data-go="lessons">
                Lessons
              </button>
              <button type="button" data-go="test">
                Typing Test
              </button>
              <button type="button" data-go="games">
                Games
              </button>
            </nav>
            <button type="button" id="who" title="Change student"></button>
            <button type="button" id="snd" aria-pressed="true">
              Sound: On
            </button>
          </div>
        </header>

        <main id="app"></main>

        <footer>
          <span>
            <strong>DK Education Center</strong>, Sainik Nagar, Bahadurgarh
          </span>{" "}
          <span>
            Copyright &copy; 2027 DK Internet Point. All rights reserved.
          </span>
        </footer>
      </div>
    </div>
  );
}
