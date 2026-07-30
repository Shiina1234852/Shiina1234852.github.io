"use client";

import { useEffect, useMemo, useState } from "react";

type GalleryItem = {
  id: number;
  title: string;
  note: string;
  src: string;
  category: "mashiro" | "official" | "private";
  size?: "wide" | "tall";
  position?: string;
};

const gallery: GalleryItem[] = [
  {
    id: 1,
    title: "雪白画室",
    note: "为真白收藏的第一束春日光",
    src: "/og-subtle.png",
    category: "private",
    size: "wide",
  },
  {
    id: 2,
    title: "Room 202",
    note: "椎名真白官方角色设定",
    src: "/mashiro-official.png",
    category: "mashiro",
    size: "wide",
  },
  {
    id: 3,
    title: "红瞳近景",
    note: "安静得像一张尚未落笔的画",
    src: "/og-subtle.png",
    category: "mashiro",
    size: "tall",
    position: "18% center",
  },
  {
    id: 4,
    title: "表情设定",
    note: "每一个细微表情都值得单独收藏",
    src: "/mashiro-official.png",
    category: "mashiro",
    position: "82% center",
  },
  {
    id: 5,
    title: "真白挂画",
    note: "只属于真白的粉白色收藏",
    src: "/gallery-mashiro-tapestry.jpg",
    category: "official",
    size: "tall",
  },
  {
    id: 6,
    title: "真白方巾",
    note: "把安静的午后收进一块柔软画布",
    src: "/gallery-mashiro-towel.jpg",
    category: "official",
  },
  {
    id: 7,
    title: "绘画时间",
    note: "真白与她没有画完的下一笔",
    src: "/gallery-mashiro-mousepad.jpg",
    category: "official",
    size: "wide",
  },
  {
    id: 8,
    title: "双面真白",
    note: "同一份喜欢的两种收藏方式",
    src: "/gallery-mashiro-cushion.jpg",
    category: "official",
  },
  {
    id: 9,
    title: "泳池边的真白",
    note: "清透蓝色衬得红瞳更加醒目",
    src: "/gallery-mashiro-poster.jpg",
    category: "official",
    size: "wide",
  },
  {
    id: 10,
    title: "掌心收藏",
    note: "让真白住进每天都会看见的地方",
    src: "/gallery-mashiro-phone.jpg",
    category: "official",
  },
  {
    id: 11,
    title: "真白手办",
    note: "安静坐着，也依然是视线的中心",
    src: "/gallery-mashiro-figure.jpg",
    category: "official",
    size: "tall",
  },
  {
    id: 12,
    title: "晚安真白",
    note: "一整晚的柔软色彩都留给她",
    src: "/gallery-mashiro-pillow.jpg",
    category: "official",
    size: "wide",
  },
  {
    id: 13,
    title: "浅金色光线",
    note: "发梢被春日照亮的一瞬",
    src: "/og-subtle.png",
    category: "mashiro",
    position: "10% center",
  },
  {
    id: 14,
    title: "画稿之间",
    note: "纸张飞起时，真白依然安静",
    src: "/og-subtle.png",
    category: "private",
    size: "wide",
    position: "35% center",
  },
  {
    id: 15,
    title: "Room 202 全身设定",
    note: "最熟悉的校服与最特别的真白",
    src: "/mashiro-official.png",
    category: "mashiro",
    size: "tall",
    position: "12% center",
  },
  {
    id: 16,
    title: "真白侧颜",
    note: "官方设定里的安静侧影",
    src: "/mashiro-official.png",
    category: "mashiro",
    position: "68% center",
  },
  {
    id: 17,
    title: "粉白线稿",
    note: "挂画里藏着另一幅真白",
    src: "/gallery-mashiro-tapestry.jpg",
    category: "official",
    size: "wide",
    position: "24% center",
  },
  {
    id: 18,
    title: "年轮蛋糕时刻",
    note: "今天的灵感，也从喜欢的甜点开始",
    src: "/og-subtle.png",
    category: "private",
    position: "12% bottom",
  },
  {
    id: 19,
    title: "真白收藏套",
    note: "把同一个身影带进不同日常",
    src: "/gallery-mashiro-phone.jpg",
    category: "official",
    size: "wide",
    position: "55% center",
  },
  {
    id: 20,
    title: "只看真白",
    note: "画廊的最后一格，也只留给她",
    src: "/gallery-mashiro-cushion.jpg",
    category: "mashiro",
    position: "22% center",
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
  const [roomClicks, setRoomClicks] = useState(0);
  const [mood, setMood] = useState(0);
  const [sparks, setSparks] = useState<
    { id: number; left: number; top: number; glyph: string }[]
  >([]);

  useEffect(() => {
    const saved = Number(window.localStorage.getItem("mashiro-support"));
    if (Number.isFinite(saved) && saved >= 202) setSupport(saved);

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
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const visibleGallery = useMemo(
    () => (filter === "all" ? gallery : gallery.filter((item) => item.category === filter)),
    [filter],
  );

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
            <img src="/og-subtle.png" alt="椎名真白在雪白画室中的专属插画" />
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
          {roomClicks >= 5 && (
            <div className="secret-note" role="status">
              <button onClick={() => setRoomClicks(0)} aria-label="关闭隐藏便签">
                ×
              </button>
              <small>SECRET NOTE · 202</small>
              <b>你发现了真白的隐藏画稿。</b>
              <p>欢迎来到 202 号房。今天也请好好珍藏你的喜欢。</p>
            </div>
          )}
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
              <span className="section-index">03 / COLLECTION GALLERY</span>
              <h2>真白收藏画廊 <sup>{gallery.length}</sup></h2>
              <p>点击任意藏品，可以进入沉浸式查看。</p>
            </div>
            <div className="gallery-filters" role="group" aria-label="筛选画廊">
              {[
                ["all", "全部"],
                ["mashiro", "真白特写"],
                ["official", "官方藏品"],
                ["private", "私藏创作"],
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
          </div>
          <div className="gallery-grid">
            {visibleGallery.map((item, index) => (
              <button
                className={`gallery-item ${item.size ?? ""}`}
                key={item.id}
                onClick={() => setSelected(item)}
                style={{ "--delay": `${index * 35}ms` } as React.CSSProperties}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  style={{ objectPosition: item.position ?? "center" }}
                />
                <span className="gallery-number">{String(item.id).padStart(2, "0")}</span>
                <span className="gallery-meta">
                  <b>{item.title}</b>
                  <small>{item.note}</small>
                </span>
                <i className="gallery-open">＋</i>
              </button>
            ))}
          </div>
          <p className="source-note">
            所有官方资料图均只展示椎名真白，素材来源于作品官方网站，仅作为非商业个人收藏展示。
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
          <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
            <img src={selected.src} alt={selected.title} />
            <div>
              <span>COLLECTION {String(selected.id).padStart(2, "0")}</span>
              <h3>{selected.title}</h3>
              <p>{selected.note}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
