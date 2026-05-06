export default function Home() {
  const hotCases = [
    {
      title: "AI国风人物写真",
      type: "图片提示词",
      platform: "Midjourney / 即梦 / ChatGPT",
      tag: "热门",
      desc: "适合生成国风人物、古代服饰、电影感写真。",
    },
    {
      title: "电商产品高级主图",
      type: "图片提示词",
      platform: "ChatGPT / 豆包 / 通义万相",
      tag: "会员",
      desc: "适合商品主图、详情页、品牌宣传图。",
    },
    {
      title: "古风打斗短视频",
      type: "视频提示词",
      platform: "可灵 / Runway / Pika",
      tag: "热门",
      desc: "适合玄幻、武侠、古风动作镜头。",
    },
    {
      title: "产品旋转广告视频",
      type: "视频提示词",
      platform: "可灵 / Vidu / Luma",
      tag: "会员",
      desc: "适合电商产品展示、品牌广告短片。",
    },
    {
      title: "治愈女声流行歌",
      type: "音乐提示词",
      platform: "Suno / Udio",
      tag: "热门",
      desc: "适合短视频BGM、情感内容、个人歌曲。",
    },
    {
      title: "赛博朋克电子音乐",
      type: "音乐提示词",
      platform: "Suno / Udio / Stable Audio",
      tag: "会员",
      desc: "适合科技感视频、游戏、潮流视觉内容。",
    },
  ];

  return (
    <main className="min-h-screen bg-[#0f172a] text-white">
      {/* 顶部导航 */}
      <header className="border-b border-white/10 bg-[#0f172a]/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="text-2xl font-bold tracking-wide">提示词工坊</div>

          <nav className="hidden gap-8 text-sm text-slate-300 md:flex">
            <a href="#" className="hover:text-white">首页</a>
            <a href="#" className="hover:text-white">提示词生成器</a>
            <a href="#" className="hover:text-white">热门案例库</a>
            <a href="#" className="hover:text-white">AI图片</a>
            <a href="#" className="hover:text-white">AI视频</a>
            <a href="#" className="hover:text-white">AI音乐</a>
          </nav>

          <button className="rounded-full bg-white px-5 py-2 text-sm font-medium text-slate-900 hover:bg-slate-200">
            登录 / 个人主页
          </button>
        </div>
      </header>

      {/* 首屏 */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center">
        <div>
          <div className="mb-5 inline-flex rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
            AI图片 · AI视频 · AI音乐 · 中英双语提示词
          </div>

          <h1 className="text-5xl font-extrabold leading-tight md:text-6xl">
            不会写提示词，
            <br />
            也能用好 AI
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            通过选择选项，自动生成图片、视频、音乐提示词。
            支持中文、英文、中英结合输出，复制即可使用。
          </p>

          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <span className="rounded-full bg-white/10 px-4 py-2">中英双语</span>
            <span className="rounded-full bg-white/10 px-4 py-2">一键复制</span>
            <span className="rounded-full bg-white/10 px-4 py-2">热门案例</span>
            <span className="rounded-full bg-white/10 px-4 py-2">效果展示</span>
            <span className="rounded-full bg-yellow-400 px-4 py-2 font-semibold text-slate-950">
              19.9元 / 年
            </span>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <button className="rounded-xl bg-cyan-400 px-7 py-4 font-semibold text-slate-950 hover:bg-cyan-300">
              立即生成提示词
            </button>
            <button className="rounded-xl border border-white/20 px-7 py-4 font-semibold text-white hover:bg-white/10">
              查看热门案例
            </button>
          </div>
        </div>

        {/* 右侧模拟卡片 */}
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl">
          <div className="mb-4 rounded-2xl bg-gradient-to-br from-cyan-300 to-purple-400 p-1">
            <div className="h-56 rounded-2xl bg-slate-900/80 p-6">
              <div className="mb-4 h-4 w-32 rounded bg-white/30" />
              <div className="mb-3 h-3 w-full rounded bg-white/20" />
              <div className="mb-3 h-3 w-5/6 rounded bg-white/20" />
              <div className="mb-3 h-3 w-4/6 rounded bg-white/20" />
              <div className="mt-8 rounded-xl bg-white/10 p-4 text-sm text-slate-200">
                一位国风少女站在长安街头，电影感光影，夕阳逆光，细节丰富，9:16竖屏构图。
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-950 p-5">
            <p className="mb-2 text-sm text-cyan-300">English Prompt</p>
            <p className="text-sm leading-7 text-slate-300">
              A Chinese ancient style girl standing on a Chang'an street,
              cinematic lighting, sunset backlight, rich details, vertical 9:16 composition.
            </p>
          </div>
        </div>
      </section>

      {/* 三大入口 */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <h2 className="mb-8 text-3xl font-bold">选择你要创作的内容</h2>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
            <div className="mb-5 text-4xl">🖼️</div>
            <h3 className="mb-3 text-2xl font-bold">AI图片提示词</h3>
            <p className="mb-6 leading-7 text-slate-300">
              适合AI写真、电商图、头像、海报、封面图。
            </p>
            <button className="rounded-xl bg-white px-5 py-3 font-medium text-slate-950">
              进入图片提示词
            </button>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
            <div className="mb-5 text-4xl">🎬</div>
            <h3 className="mb-3 text-2xl font-bold">AI视频提示词</h3>
            <p className="mb-6 leading-7 text-slate-300">
              适合短视频、镜头运动、产品广告、古风打斗。
            </p>
            <button className="rounded-xl bg-white px-5 py-3 font-medium text-slate-950">
              进入视频提示词
            </button>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
            <div className="mb-5 text-4xl">🎵</div>
            <h3 className="mb-3 text-2xl font-bold">AI音乐提示词</h3>
            <p className="mb-6 leading-7 text-slate-300">
              适合Suno、Udio、短视频BGM、歌曲创作。
            </p>
            <button className="rounded-xl bg-white px-5 py-3 font-medium text-slate-950">
              进入音乐提示词
            </button>
          </div>
        </div>
      </section>

      {/* 热门案例 */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold">热门AI提示词案例</h2>
            <p className="mt-3 text-slate-300">
              图片、视频、音乐三大类模板，配套效果展示，中英双语复制即可使用。
            </p>
          </div>
          <button className="hidden rounded-xl border border-white/20 px-5 py-3 text-sm md:block">
            查看全部案例
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {hotCases.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <div className="mb-5 flex h-40 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-700 to-slate-900 text-5xl">
                {item.type === "图片提示词" && "🖼️"}
                {item.type === "视频提示词" && "🎬"}
                {item.type === "音乐提示词" && "🎵"}
              </div>

              <div className="mb-3 flex items-center gap-2">
                <span className="rounded-full bg-cyan-400/20 px-3 py-1 text-xs text-cyan-200">
                  {item.type}
                </span>
                <span className="rounded-full bg-yellow-400/20 px-3 py-1 text-xs text-yellow-200">
                  {item.tag}
                </span>
              </div>

              <h3 className="mb-2 text-xl font-bold">{item.title}</h3>
              <p className="mb-3 text-sm text-slate-400">{item.platform}</p>
              <p className="mb-5 leading-7 text-slate-300">{item.desc}</p>

              <button className="rounded-xl bg-white px-5 py-3 text-sm font-medium text-slate-950">
                查看详情
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 会员区域 */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="rounded-3xl border border-yellow-300/30 bg-yellow-300/10 p-10 md:flex md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-bold">全站会员，一年只要 19.9 元</h2>
            <p className="mt-4 max-w-2xl leading-8 text-slate-200">
              解锁图片、视频、音乐全部提示词模板。无积分、无单模板购买、无隐藏收费。
            </p>

            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <span className="rounded-full bg-white/10 px-4 py-2">全站模板解锁</span>
              <span className="rounded-full bg-white/10 px-4 py-2">无限复制</span>
              <span className="rounded-full bg-white/10 px-4 py-2">查看全部效果</span>
              <span className="rounded-full bg-white/10 px-4 py-2">持续更新</span>
            </div>
          </div>

          <button className="mt-8 rounded-xl bg-yellow-300 px-8 py-4 font-bold text-slate-950 hover:bg-yellow-200 md:mt-0">
            去个人主页开通
          </button>
        </div>
      </section>

      {/* 底部 */}
      <footer className="border-t border-white/10 px-6 py-10 text-center text-sm text-slate-400">
        © 2026 提示词工坊 · AI提示词生成与案例展示平台
      </footer>
    </main>
  );
}