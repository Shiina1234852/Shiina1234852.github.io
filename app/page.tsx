"use client";

import { useEffect, useMemo, useState } from "react";

type GalleryItem = {
  id: number;
  title: string;
  note: string;
  src: string;
  category: "close" | "mid" | "scene";
  source: string;
  size?: "wide" | "tall";
  position?: string;
};

const gallery: GalleryItem[] = [
  {
    id: 1,
    title: "侧颜与蓝",
    note: "视线停在红瞳，也停在那一小片安静的蓝。",
    src: "/gallery-v2/mashiro-01-close.jpg",
    category: "close",
    source: "你提供的无水印示范",
    size: "tall",
  },
  {
    id: 2,
    title: "房间里的回眸",
    note: "像是刚从画纸上抬头，连空气也一起慢下来。",
    src: "/gallery-v2/mashiro-02-room.jpg",
    category: "mid",
    source: "你提供的无水印示范",
    size: "wide",
  },
  {
    id: 3,
    title: "聚光灯下",
    note: "远一点看，真白仍然是画面唯一的重心。",
    src: "/gallery-v2/mashiro-03-night.jpg",
    category: "scene",
    source: "动画官网 · 第 1 话",
    size: "wide",
  },
  {
    id: 4,
    title: "窗边停顿",
    note: "没有台词的一秒，反而最像她。",
    src: "/gallery-v2/mashiro-04-window.jpg",
    category: "close",
    source: "动画官网 · 第 1 话",
  },
  {
    id: 5,
    title: "年轮蛋糕",
    note: "认真吃甜点的样子，也被好好收进这一格。",
    src: "/gallery-v2/mashiro-05-baumkuchen.jpg",
    category: "mid",
    source: "动画官网 · 第 2 话",
  },
  {
    id: 6,
    title: "倒置的夕阳",
    note: "光线把世界翻转，红瞳依然清醒。",
    src: "/gallery-v2/mashiro-06-sunset.jpg",
    category: "close",
    source: "动画官网 · 第 3 话",
    size: "wide",
  },
  {
    id: 7,
    title: "静静看着",
    note: "安静得像留白，却让视线无法离开。",
    src: "/gallery-v2/mashiro-07-quiet.jpg",
    category: "close",
    source: "动画官网 · 第 4 话",
  },
  {
    id: 8,
    title: "桌边画稿",
    note: "日常、画纸和一束从窗边落下来的光。",
    src: "/gallery-v2/mashiro-08-desk.jpg",
    category: "mid",
    source: "动画官网 · 第 5 话",
    size: "wide",
  },
  {
    id: 9,
    title: "红瞳特写",
    note: "只留一双眼睛，也足够认出真白。",
    src: "/gallery-v2/mashiro-09-eyes.jpg",
    category: "close",
    source: "动画官网 · 第 10 话",
    size: "tall",
  },
  {
    id: 10,
    title: "吹干头发",
    note: "平常得不能再平常的一刻，却很适合反复看。",
    src: "/gallery-v2/mashiro-10-hairdryer.jpg",
    category: "mid",
    source: "动画官网 · 第 13 话",
  },
  {
    id: 11,
    title: "侧目",
    note: "一点点疑惑，和一点点只属于她的直白。",
    src: "/gallery-v2/mashiro-11-sideglance.jpg",
    category: "close",
    source: "动画官网 · 第 17 话",
  },
  {
    id: 12,
    title: "漫画封面",
    note: "从她的肩后看过去，画里也还是她。",
    src: "/gallery-v2/mashiro-12-manga.jpg",
    category: "scene",
    source: "动画官网 · 第 21 话",
    size: "tall",
  },
  {
    id: 13,
    title: "深蓝夜色",
    note: "夜色压低了饱和度，只留下真白的轮廓。",
    src: "/gallery-v2/mashiro-13-night-room.jpg",
    category: "scene",
    source: "动画官网 · 第 22 话",
    size: "wide",
  },
  {
    id: 14,
    title: "暖光",
    note: "暖橙色落下来，表情也变得比平时更柔软。",
    src: "/gallery-v2/mashiro-14-warm-light.jpg",
    category: "close",
    source: "动画官网 · 第 24 话",
  },
  {
    id: 15,
    title: "柔软侧影",
    note: "浅金长发从肩头落下，像被光轻轻描了一遍。",
    src: "/gallery-v2/mashiro-15-soft-profile.jpg",
    category: "close",
    source: "动画官网 · 第 6 话",
    size: "tall",
  },
  {
    id: 16,
    title: "苹果与帽檐",
    note: "场景热闹，真白的节奏还是慢半拍。",
    src: "/gallery-v2/mashiro-16-festival.jpg",
    category: "mid",
    source: "动画官网 · 第 7 话",
    size: "tall",
  },
  {
    id: 17,
    title: "森林展牌",
    note: "有一点奇妙装扮，也仍然是真白式的镇定。",
    src: "/gallery-v2/mashiro-17-forest.jpg",
    category: "scene",
    source: "动画官网 · 第 11 话",
    size: "tall",
  },
  {
    id: 18,
    title: "冬日绒球",
    note: "只露出半个侧影，也能认出那束浅金色。",
    src: "/gallery-v2/mashiro-18-winter.jpg",
    category: "mid",
    source: "动画官网 · 第 14 话",
    size: "tall",
  },
  {
    id: 19,
    title: "走廊尽头",
    note: "远一点的真白，像画面里被特意留下的标记。",
    src: "/gallery-v2/mashiro-19-hallway.jpg",
    category: "scene",
    source: "动画官网 · 第 15 话",
    size: "tall",
  },
  {
    id: 20,
    title: "小小一口",
    note: "认真看着手里的点心，连动作都很轻。",
    src: "/gallery-v2/mashiro-20-snack.jpg",
    category: "mid",
    source: "动画官网 · 第 16 话",
    size: "tall",
  },
  {
    id: 21,
    title: "教室门边",
    note: "站在亮处的真白，把走廊也变得安静。",
    src: "/gallery-v2/mashiro-21-school.jpg",
    category: "mid",
    source: "动画官网 · 第 18 话",
    size: "tall",
  },
  {
    id: 22,
    title: "画室一隅",
    note: "镜头退远一点，画架、光线和真白都在。",
    src: "/gallery-v2/mashiro-22-art-room.jpg",
    category: "scene",
    source: "动画官网 · 第 19 话",
    size: "tall",
  },
  {
    id: 23,
    title: "晴空下",
    note: "蓝天让浅金色更亮，也让红瞳更清楚。",
    src: "/gallery-v2/mashiro-23-morning.jpg",
    category: "scene",
    source: "动画官网 · 第 20 话",
    size: "tall",
  },
  {
    id: 24,
    title: "雨伞下",
    note: "雨天的远景，只留下一束浅金色背影。",
    src: "/gallery-v2/mashiro-24-rain.jpg",
    category: "scene",
    source: "动画官网 · 第 21 话",
    size: "tall",
  },
];

const moods = [
  "今天的真白：适合画一场只有你看得懂的雪。",
  "今天的真白：请用一块年轮蛋糕交换灵感。",
  "今天的真白：安静不是空白，是颜色还没落下。",
  "今天的真白：Room 202 的灯还亮着。",
];

export default function Home() {
  const [support, setSupport] = useState(202);
  const [filter, setFilter] = useState<"all" | GalleryItem["category"]>("all");
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const [galleryOrder, setGalleryOrder] = useState(() => gallery.map((item) => item.id));
  const [viewMode, setViewMode] = useState<"mosaic" | "film">("mosaic");
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [autoFrame, setAutoFrame] = useState(0);
  const [autoPaused, setAutoPaused] = useState(false);
  const [roomClicks, setRoomClicks] = useState(0);
  const [mood, setMood] = useState(0);
  const [sparks, setSparks] = useState<
    { id: number; left: number; top: number; glyph: string }[]
  >([]);

  const visibleGallery = useMemo(() => {
    const ordered = galleryOrder
      .map((id) => gallery.find((item) => item.id === id))
      .filter((item): item is GalleryItem => Boolean(item));
    return filter === "all" ? ordered : ordered.filter((item) => item.category === filter);
  }, [filter, galleryOrder]);
  const featuredItem = visibleGallery[autoFrame % Math.max(visibleGallery.length, 1)] ?? gallery[0];

  useEffect(() => {
    const saved = Number(window.localStorage.getItem("mashiro-support"));
    if (Number.isFinite(saved) && saved >= 202) setSupport(saved);
    const savedFavorites = JSON.parse(window.localStorage.getItem("mashiro-gallery-favorites") ?? "[]");
    if (Array.isArray(savedFavorites)) {
      setFavorites(new Set(savedFavorites.filter((id) => typeof id === "number")));
    }

    const moveGlow = (event: PointerEvent) => {
      document.documentElement.style.setProperty("--mouse-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${event.clientY}px`);
    };
    window.addEventListener("pointermove", moveGlow);
    return () => window.removeEventListener("pointermove", moveGlow);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
      if (!selected || visibleGallery.length === 0) return;
      const current = visibleGallery.findIndex((item) => item.id === selected.id);
      if (event.key === "ArrowRight") {
        setSelected(visibleGallery[(current + 1) % visibleGallery.length]);
      }
      if (event.key === "ArrowLeft") {
        setSelected(visibleGallery[(current - 1 + visibleGallery.length) % visibleGallery.length]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, visibleGallery]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (autoPaused || reducedMotion.matches || visibleGallery.length < 2) return;
    const timer = window.setInterval(() => {
      setAutoFrame((current) => (current + 1) % visibleGallery.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [autoPaused, visibleGallery]);

  const addSupport = (event: React.MouseEvent<HTMLButtonElement>) => {
    const next = support + 1;
    setSupport(next);
    window.localStorage.setItem("mashiro-support", String(next));
    const rect = event.currentTarget.getBoundingClientRect();
    const batch = Array.from({ length: 9 }, (_, index) => ({
      id: Date.now() + index,
      left: rect.left + rect.width / 2 + (Math.random() - 0.5) * 80,
      top: rect.top + rect.height / 2 + (Math.random() - 0.5) * 30,
      glyph: index % 3 === 0 ? "✦" : index % 2 === 0 ? "♡" : "❀",
    }));
    setSparks((current) => [...current, ...batch]);
    window.setTimeout(
      () => setSparks((current) => current.filter((spark) => !batch.some((item) => item.id === spark.id))),
      1100,
    );
  };

  const knockRoom = () => setRoomClicks((count) => Math.min(count + 1, 5));

  const toggleFavorite = (id: number) => {
    setFavorites((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      window.localStorage.setItem("mashiro-gallery-favorites", JSON.stringify([...next]));
      return next;
    });
  };

  const shuffleGallery = () => {
    setGalleryOrder((current) => {
      const next = [...current];
      for (let index = next.length - 1; index > 0; index -= 1) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [next[index], next[swapIndex]] = [next[swapIndex], next[index]];
      }
      return next;
    });
  };

  const moveLightbox = (offset: number) => {
    if (!selected || visibleGallery.length === 0) return;
    const current = visibleGallery.findIndex((item) => item.id === selected.id);
    setSelected(visibleGallery[(current + offset + visibleGallery.length) % visibleGallery.length]);
  };

  return (
    <main>
      <div className="cursor-glow" aria-hidden="true" />
      <div className="petal-field" aria-hidden="true">
        {Array.from({ length: 14 }, (_, index) => (
          <i key={index} style={{ "--i": index } as React.CSSProperties} />
        ))}
      </div>
      {sparks.map((spark) => (
        <span
          className="spark"
          key={spark.id}
          style={{ left: spark.left, top: spark.top }}
          aria-hidden="true"
        >
          {spark.glyph}
        </span>
      ))}

      <header className="site-header">
        <a className="brand" href="#top" aria-label="回到首页">
          <span className="brand-mark">真</span>
          <span>
            <b>SHIINA MASHIRO</b>
            <small>ROOM 202 PRIVATE COLLECTION</small>
          </span>
        </a>
        <nav aria-label="主导航">
          <a href="#profile">真白档案</a>
          <a href="#love">偏爱理由</a>
          <a href="#gallery">收藏画廊</a>
          <a href="#lab">互动机关</a>
        </nav>
        <div className="header-status">
          <span className="pulse-dot" />
          MASHIRO SIGNAL · {support}
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow">
            <span>PRIVATE COLLECTION</span>
            <span>NO. 0202</span>
          </div>
          <p className="kicker">献给那个把世界画得安静又明亮的人</p>
          <h1>
            椎名<span>真白</span>
          </h1>
          <p className="hero-jp">しいな ましろ</p>
          <p className="hero-intro">
            这里不是人物百科。
            <br />
            只是把那些不想忘记的瞬间，认真放在一起。
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#gallery">
              打开收藏画廊 <span>↗</span>
            </a>
            <button className="ghost-button" onClick={addSupport}>
              为真白点亮 <span>♡ {support}</span>
            </button>
          </div>
          <div className="personal-signature">
            <span>PERSONAL NOTE</span>
            <p>“喜欢她的第很多天，依旧会被那双红色眼睛击中。”</p>
          </div>
        </div>

        <div className="hero-visual" aria-label="椎名真白专属插画">
          <div className="visual-frame">
            <img src="/og-contrast.png" alt="椎名真白在雪白画室中的专属插画" />
            <div className="frame-shine" />
          </div>
          <button
            className={`room-badge ${roomClicks >= 5 ? "unlocked" : ""}`}
            onClick={knockRoom}
            aria-label="敲响 202 号房，连续点击五次会发现隐藏内容"
          >
            <small>room no.</small>
            <b>202</b>
            <span>{roomClicks >= 5 ? "UNLOCKED" : `${roomClicks}/5 KNOCK`}</span>
          </button>
          <div className="visual-note">
            <span>01</span>
            <p>长发像落在纸上的浅金色颜料，红瞳是整幅画的落款。</p>
          </div>
        </div>

        <div className="scroll-cue">
          <span />
          SCROLL TO ARCHIVE
        </div>
      </section>

      <section className="profile section-shell" id="profile">
        <div className="section-heading">
          <span className="section-index">01 / PROFILE</span>
          <h2>关于真白，<em>每一项都值得收藏。</em></h2>
          <p>不讲故事梗概，只把那些值得反复看见的细节留在这里。</p>
        </div>
        <div className="profile-grid">
          <article className="profile-card profile-image">
            <img src="/mashiro-official.png" alt="椎名真白官方角色设定图" />
            <div className="official-tag">OFFICIAL CHARACTER SHEET</div>
          </article>
          <article className="profile-card data-card">
            <div className="data-title">
              <span>ROOM 202 RESIDENT</span>
              <b>椎名 ましろ</b>
            </div>
            <dl>
              <div><dt>名字</dt><dd>椎名真白 / Shiina Mashiro</dd></div>
              <div><dt>身份</dt><dd>天才画家 · 漫画家志愿</dd></div>
              <div><dt>代表色</dt><dd><i className="color pink" /><i className="color cream" /><i className="color blue" /></dd></div>
              <div><dt>偏爱</dt><dd>年轮蛋糕 · 画画 · 安静</dd></div>
              <div><dt>声优</dt><dd>茅野爱衣</dd></div>
            </dl>
            <div className="affection-meter">
              <span>收藏浓度</span>
              <div><i /><i /><i /><i /><i /></div>
              <b>∞</b>
            </div>
          </article>
          <article className="profile-card quote-card">
            <span>COLLECTION NOTE / 01</span>
            <p>她像一张留白很多的画。越安静，越让人想一直看下去。</p>
            <div className="scribble">mashiro!</div>
          </article>
        </div>
      </section>

      <section className="love section-shell" id="love">
        <div className="section-heading split-heading">
          <div>
            <span className="section-index">02 / DETAILS THAT STAY</span>
            <h2>有些细节，<em>看过之后就很难忘记。</em></h2>
          </div>
          <p>没有写在标题里的答案，大概都藏在反复出现的 202、浅金色与每一格留白里。</p>
        </div>
        <div className="love-grid">
          {[
            ["01", "天才与笨拙", "画笔下无所不能，生活里却保留着最不可思议的反差。"],
            ["02", "安静的直球", "她不喧闹，却总能用最短的话，让心跳突然变得很响。"],
            ["03", "红瞳与金发", "像白纸上最克制的两种颜色，第一眼就无法移开视线。"],
            ["04", "只属于她的节奏", "不迎合、不解释，按照自己的方式认真看世界。"],
          ].map(([number, title, copy]) => (
            <article className="love-card" key={number}>
              <span>{number}</span>
              <div className="card-glyph">{number === "01" ? "✦" : number === "02" ? "♡" : number === "03" ? "◌" : "❀"}</div>
              <h3>{title}</h3>
              <p>{copy}</p>
              <i />
            </article>
          ))}
        </div>
      </section>

      <section className="gallery-section" id="gallery">
        <div className="section-shell">
          <div className="section-heading gallery-heading">
            <div>
              <span className="section-index">03 / MASHIRO FILM ARCHIVE</span>
              <h2>真白影像画廊 <sup>{gallery.length}</sup></h2>
              <p>近景、中景与场景镜头交错排列。点击照片后可用方向键翻页。</p>
            </div>
            <div className="gallery-summary" aria-label="画廊状态">
              <span><b>{String(visibleGallery.length).padStart(2, "0")}</b> 正在展出</span>
              <span><b>{String(favorites.size).padStart(2, "0")}</b> 已收藏</span>
            </div>
          </div>

          <div
            className={`gallery-featured ${autoPaused ? "paused" : ""}`}
            onMouseEnter={() => setAutoPaused(true)}
            onMouseLeave={() => setAutoPaused(false)}
          >
            <button
              className="gallery-featured-image"
              onClick={() => setSelected(featuredItem)}
              aria-label={`查看自动轮播画面：${featuredItem.title}`}
            >
              <img key={featuredItem.id} src={featuredItem.src} alt={featuredItem.title} decoding="async" />
              <span className="featured-vignette" aria-hidden="true" />
              <span className="featured-index">{String(featuredItem.id).padStart(2, "0")}</span>
              <span className="featured-copy">
                <small>4× AI RESTORED · AUTO FRAME</small>
                <b>{featuredItem.title}</b>
                <em>{featuredItem.note}</em>
              </span>
              <i className="featured-open">点击展开 ↗</i>
            </button>
            <button
              className="featured-auto-toggle"
              onClick={() => setAutoPaused((current) => !current)}
              aria-pressed={autoPaused}
            >
              <i className="auto-pulse" />
              {autoPaused ? "继续自动播放" : "自动播放中"}
            </button>
            <div className="featured-timeline" aria-label="自动轮播进度">
              {visibleGallery.map((item, index) => (
                <button
                  key={item.id}
                  className={featuredItem.id === item.id ? "active" : ""}
                  onClick={() => setAutoFrame(index)}
                  aria-label={`切换到 ${item.title}`}
                >
                  <i />
                </button>
              ))}
            </div>
          </div>

          <div className="gallery-toolbar">
            <div className="gallery-filters" role="group" aria-label="按景别筛选画廊">
              {[
                ["all", "全部镜头"],
                ["close", "近景特写"],
                ["mid", "中景日常"],
                ["scene", "氛围远景"],
              ].map(([value, label]) => (
                <button
                  className={filter === value ? "active" : ""}
                  key={value}
                  onClick={() => setFilter(value as typeof filter)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="gallery-tools" role="group" aria-label="画廊显示方式">
              <button onClick={shuffleGallery} aria-label="随机重排画廊">
                <span>↝</span> 随机排布
              </button>
              <button
                className={viewMode === "mosaic" ? "active" : ""}
                onClick={() => setViewMode("mosaic")}
                aria-pressed={viewMode === "mosaic"}
              >
                ▦ 拼贴
              </button>
              <button
                className={viewMode === "film" ? "active" : ""}
                onClick={() => setViewMode("film")}
                aria-pressed={viewMode === "film"}
              >
                ▤ 胶片
              </button>
            </div>
          </div>

          <div className={`gallery-grid ${viewMode}`}>
            {visibleGallery.map((item, index) => (
              <article
                className={`gallery-item ${item.size ?? ""}`}
                key={item.id}
                style={{ "--delay": `${index * 35}ms` } as React.CSSProperties}
              >
                <button
                  className="gallery-image-button"
                  onClick={() => setSelected(item)}
                  aria-label={`查看 ${item.title}`}
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: item.position ?? "center" }}
                  />
                  <span className="gallery-number">{String(item.id).padStart(2, "0")}</span>
                  <span className="gallery-shot">
                    {item.category === "close" ? "CLOSE" : item.category === "mid" ? "MID" : "SCENE"}
                  </span>
                  <span className="gallery-meta">
                    <b>{item.title}</b>
                    <small>{item.note}</small>
                  </span>
                  <i className="gallery-open">↗</i>
                </button>
                <button
                  className={`gallery-favorite ${favorites.has(item.id) ? "saved" : ""}`}
                  onClick={() => toggleFavorite(item.id)}
                  aria-label={favorites.has(item.id) ? `取消收藏 ${item.title}` : `收藏 ${item.title}`}
                  aria-pressed={favorites.has(item.id)}
                >
                  {favorites.has(item.id) ? "♥" : "♡"}
                </button>
              </article>
            ))}
          </div>
          <div className="gallery-hint" aria-hidden="true">
            <span>DRAG / SCROLL</span>
            <i />
            <span>ROOM 202 · {String(visibleGallery.length).padStart(2, "0")} FRAMES</span>
          </div>
          <p className="source-note">
            画廊仅展示椎名真白。动画截图来自作品官方站点，并经过 4× 动漫超分辨率修复；另含两张由你提供的无水印示范图，仅作非商业个人收藏展示。
          </p>
        </div>
      </section>

      <section className="interaction-lab section-shell" id="lab">
        <div className="section-heading">
          <span className="section-index">04 / ROOM 202 INTERACTION</span>
          <h2>把喜欢变成<em>可以触碰的机关。</em></h2>
        </div>
        <div className="lab-grid">
          <article className="lab-card support-machine">
            <span>MASHIRO SIGNAL · 202</span>
            <div className="support-number">{support}</div>
            <p>这台机器会记住你为真白点亮的每一次心动。</p>
            <button onClick={addSupport}>点亮真白能量 <b>♡</b></button>
          </article>
          <article className="lab-card mood-machine">
            <span>MASHIRO MOMENT</span>
            <div className="mood-orbit"><i>真</i><i /><i /><i /></div>
            <p>{moods[mood]}</p>
            <button onClick={() => setMood((current) => (current + 1) % moods.length)}>
              抽取今日真白 <b>↻</b>
            </button>
          </article>
          <article className="lab-card secret-machine" onClick={knockRoom}>
            <span>SECRET MECHANISM</span>
            <div className="door">
              <b>202</b>
              <i />
            </div>
            <p>{roomClicks >= 5 ? "隐藏画稿已经解锁。" : "试着连续敲五次 202 号房的门。"} </p>
            <button onClick={knockRoom}>敲门 <b>{roomClicks}/5</b></button>
          </article>
        </div>
      </section>

      <footer>
        <div className="footer-mark">椎名真白</div>
        <p>MADE WITH QUIET DEVOTION · ROOM 202 PRIVATE COLLECTION</p>
        <div>
          <a href="https://sakurasou.tv/character.html" target="_blank" rel="noreferrer">动画官网 ↗</a>
          <a href="https://sakurasou.dengeki.com/character/" target="_blank" rel="noreferrer">原作官网 ↗</a>
        </div>
        <small>非商业个人收藏页面。角色与作品相关权利归原作者及权利方所有。</small>
      </footer>

      {selected && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setSelected(null)}>
          <button className="lightbox-close" onClick={() => setSelected(null)} aria-label="关闭大图">×</button>
          <button className="lightbox-nav previous" onClick={(event) => { event.stopPropagation(); moveLightbox(-1); }} aria-label="上一张">←</button>
          <button className="lightbox-nav next" onClick={(event) => { event.stopPropagation(); moveLightbox(1); }} aria-label="下一张">→</button>
          <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
            <div className="lightbox-image">
              <img src={selected.src} alt={selected.title} />
              <span className="lightbox-scan" aria-hidden="true" />
            </div>
            <div className="lightbox-copy">
              <span>
                FRAME {String(visibleGallery.findIndex((item) => item.id === selected.id) + 1).padStart(2, "0")}
                {" / "}
                {String(visibleGallery.length).padStart(2, "0")}
              </span>
              <h3>{selected.title}</h3>
              <p>{selected.note}</p>
              <small>{selected.source}</small>
              <button
                className={favorites.has(selected.id) ? "saved" : ""}
                onClick={() => toggleFavorite(selected.id)}
                aria-pressed={favorites.has(selected.id)}
              >
                {favorites.has(selected.id) ? "♥ 已留在收藏里" : "♡ 留下这一格"}
              </button>
              <div className="lightbox-progress" aria-hidden="true">
                <i style={{ width: `${((visibleGallery.findIndex((item) => item.id === selected.id) + 1) / visibleGallery.length) * 100}%` }} />
              </div>
              <em>← → 方向键翻页 · ESC 关闭</em>
            </div>
          </div>
        </div>
      )}

      {roomClicks >= 5 && (
        <div
          className="secret-art-reveal"
          role="dialog"
          aria-modal="true"
          aria-label="真白的隐藏画稿"
          onClick={() => setRoomClicks(0)}
        >
          <button className="secret-art-close" onClick={() => setRoomClicks(0)} aria-label="关闭隐藏画稿">
            ×
          </button>
          <div className="secret-art-sheet" onClick={(event) => event.stopPropagation()}>
            <div className="secret-art-image">
              <img src="/hidden-mashiro-sketch.png" alt="真白独自在 202 号房画画的隐藏水彩画稿" />
              <i className="secret-art-light" aria-hidden="true" />
            </div>
            <div className="secret-art-caption">
              <span>SECRET ARCHIVE · ROOM 202</span>
              <h3>黄昏以前，画还没有完成。</h3>
              <p>这才是真正的隐藏画稿：只有真白一个人的 202 号房，在第五次敲门后展开。</p>
              <small>点击画稿外的区域即可收起</small>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
