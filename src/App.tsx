import { motion } from 'motion/react';

export default function App() {
  const emojis = [
    // 상단 3개
    { src: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f913/512.webp', style: { left: '18%', top: '18%', width: '90px' }, rotate: -12 }, // 1️⃣ 안경 이모지
    { src: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f49e/512.webp', style: { left: '50%', top: '15%', width: '80px', transform: 'translateX(-50%)' }, rotate: -6 }, // 2️⃣ 하트 3개 (회전하는 하트)
    { src: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f61c/512.webp', style: { left: '65%', top: '20%', width: '85px' }, rotate: 10 }, // 3️⃣ 혀 내민 이모지

    // 좌측 영역
    { src: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f373/512.webp', style: { left: '9%', top: '45%', width: '105px' }, rotate: -15 }, // 4️⃣ 후라이팬 아이콘
    { src: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f970/512.webp', style: { left: '16%', top: '65%', width: '150px' }, rotate: 8 }, // 5️⃣ 하트 안고 있는 웃는 이모지

    // 우측 영역
    { src: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f9d0/512.webp', style: { left: '88%', top: '42%', width: '90px' }, rotate: 12 }, // 6️⃣ 모노클 이모지
    { src: 'https://fonts.gstatic.com/s/e/notoemoji/latest/1f60e/512.webp', style: { left: '75%', top: '51%', width: '140px' }, rotate: -10 }, // 7️⃣ 선글라스 이모지
  ];

  const doodles = [
    { src: 'https://fonts.gstatic.com/s/e/notoemoji/latest/2728/512.webp', style: { top: '-7%', left: '-5%', width: '60px' }, rotate: -15 }, // ✨ 반짝이 1
    { src: 'https://fonts.gstatic.com/s/e/notoemoji/latest/2728/512.webp', style: { bottom: '5%', right: '-8%', width: '75px' }, rotate: 15 }, // ✨ 반짝이 2
    { src: 'https://fonts.gstatic.com/s/e/notoemoji/latest/2728/512.webp', style: { bottom: '-3%', left: '10%', width: '65px' }, rotate: -8 }, // ✨ 반짝이 3
  ];

  return (
    <div className="w-full h-screen overflow-y-auto overflow-x-hidden snap-y snap-mandatory bg-white font-sans scroll-smooth">

      {/* ======================= SLIDE 1 ======================= */}
      <section className="w-full h-screen snap-start flex flex-col items-center justify-center p-4 md:p-6 relative overflow-hidden shrink-0">

        {/* Top Left Text */}
        <div className="absolute top-6 left-6 md:top-10 md:left-20 z-30">
          <p className="text-[10px] md:text-sm font-bold text-yellow-500 tracking-[0.2em] uppercase">
            New Employee Presentation
          </p>
        </div>

        {/* Top Right Text */}
        <div className="absolute top-6 right-6 md:top-10 md:right-20 z-30 text-zinc-200 text-[10px] md:text-xs font-bold uppercase tracking-[0.5em] md:tracking-[1em] text-right">
          Creative Planner 2026
        </div>

        {/* Background Decorative Text */}
        <div className="absolute bottom-0 w-full flex justify-center opacity-[0.05] select-none pointer-events-none overflow-hidden">
          <h1 className="text-[30vw] md:text-[20vw] font-black tracking-tighter leading-none whitespace-nowrap translate-y-[20%] md:translate-y-[15%]">
            THIS IS ME
          </h1>
        </div>

        {/* Main Hero Container - Restored aspect-16-9 for stable emoji positioning */}
        <div className="w-full max-w-7xl aspect-16-9 relative flex items-center justify-center">

          {/* Floating Emojis - Responsive scaling while maintaining exact positions */}
          {emojis.map((emoji, i) => (
            <div
              key={i}
              className="emoji absolute"
              style={{
                ...emoji.style,
                transform: `scale(var(--emoji-scale, 1)) ${emoji.style.transform || ''}`,
              }}
            >
              <style dangerouslySetInnerHTML={{
                __html: `
                @media (max-width: 768px) {
                  .emoji { --emoji-scale: 0.6; }
                }
              `}} />
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: i * 0.1, duration: 0.5, type: 'spring' }}
                className="w-full h-full float-soft"
              >
                <img
                  src={emoji.src}
                  alt="emoji"
                  className="w-full h-full object-contain"
                  style={{ transform: `rotate(${emoji.rotate}deg)` }}
                />
              </motion.div>
            </div>
          ))}

          {/* Central Content */}
          <div className="text-center space-y-4 md:space-y-6 z-10 relative px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="space-y-2 md:space-y-4"
            >
              <h2 className="text-xl md:text-5xl text-yellow-500 hero-kicker font-bold">
                열정으로 시작하는
              </h2>
              <h1 className="text-6xl md:text-[10rem] text-zinc-900 font-black leading-none hero-title tracking-tighter">
                자기소개서
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 1 }}
              className="space-y-2 md:space-y-3"
            >
              <p className="text-zinc-500 text-base md:text-3xl font-medium tracking-tight break-keep">
                바로 어제 바이브코딩 열정적으로 시작했습니다
              </p>
              <p className="text-zinc-400 text-xs md:text-xl font-normal opacity-80 break-keep">
                시작이 반이라면, 저는 언제나 열정적으로 시작하겠습니다.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ======================= SLIDE 2 ======================= */}
      <section className="w-full h-screen snap-start flex flex-col items-center justify-center p-6 md:p-12 relative overflow-y-auto md:overflow-hidden shrink-0">

        {/* Shared Top Texts */}
        <div className="absolute top-6 left-6 md:top-10 md:left-20 z-30">
          <p className="text-[10px] md:text-sm font-bold text-yellow-500 tracking-[0.2em] uppercase">
            New Employee Presentation
          </p>
        </div>
        <div className="absolute top-6 right-6 md:top-10 md:right-20 z-30 text-zinc-200 text-[10px] md:text-xs font-bold uppercase tracking-[0.5em] md:tracking-[1em] text-right">
          Creative Planner 2026
        </div>

        {/* Content Container (Responsive Grid) */}
        <div className="w-full max-w-6xl flex flex-col md:flex-row items-center justify-center gap-8 md:gap-20 relative z-10 px-4 md:px-8 translate-y-4 md:translate-y-12">

          {/* Left: Profile Image Container */}
          <div className="w-full md:w-1/2 relative flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="w-full max-w-[280px] sm:max-w-[320px] md:max-w-[550px] bg-zinc-100 rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl relative z-10 p-2 md:p-4 border-2 border-zinc-50"
            >
              <div className="w-full rounded-[1.5rem] md:rounded-[2rem] overflow-hidden bg-[#F9F6EE] flex items-center justify-center">
                <img
                  src="/profile.jpg"
                  alt="박민지 AS-IS vs TO-BE"
                  className="w-full h-auto block mix-blend-multiply"
                />
              </div>
            </motion.div>

            {/* Doodle Emojis - Scaled for mobile */}
            {doodles.map((doodle, i) => (
              <motion.div
                key={`doodle-${i}`}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: 0.4 + (i * 0.15), duration: 0.6, type: 'spring' }}
                className="absolute z-20 float-soft"
                style={{
                  top: doodle.style.top,
                  left: doodle.style.left,
                  bottom: doodle.style.bottom,
                  right: doodle.style.right,
                  width: typeof window !== 'undefined' && window.innerWidth < 768 ? '40px' : doodle.style.width,
                  animationDelay: `${i * 0.5}s`
                }}
              >
                <img src={doodle.src} alt="doodle" className="w-full h-full object-contain filter drop-shadow-sm" style={{ transform: `rotate(${doodle.rotate}deg)` }} />
              </motion.div>
            ))}
          </div>

          {/* Right: Info Text Area */}
          <div className="w-full md:w-1/2 flex flex-col justify-center space-y-6 md:space-y-10 text-center md:text-left">
            {/* About Me Title */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-[4.5rem] font-black text-yellow-500 tracking-tighter">
                About Me
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="space-y-6 md:space-y-8"
            >
              {/* Name & Keyword */}
              <div className="space-y-3 md:space-y-4 border-b-2 border-zinc-100 pb-4 md:pb-6 flex flex-col items-center md:items-start">
                <div className="flex items-end gap-2 md:gap-4">
                  <h3 className="text-3xl md:text-5xl font-bold text-zinc-900 tracking-tight">박민지</h3>
                  <span className="text-lg md:text-2xl text-zinc-400 font-medium mb-0.5 md:mb-1 tracking-tight">신입 기획자</span>
                </div>

                <div className="flex pt-1">
                  <span className="px-4 py-1.5 md:px-5 md:py-2 bg-yellow-100/80 text-yellow-600 rounded-full font-bold text-sm md:text-lg tracking-widest uppercase shadow-sm inline-flex items-center justify-center">
                    # 열정
                  </span>
                </div>
              </div>

              {/* List Content */}
              <ul className="space-y-4 md:space-y-6">
                <li className="flex items-start gap-3 md:gap-4 text-left">
                  <div className="w-2 md:w-2.5 h-2 md:h-2.5 rounded-full bg-yellow-400 mt-2 md:mt-2.5 shrink-0 shadow-sm" />
                  <p className="text-lg md:text-2xl text-zinc-600 font-medium leading-relaxed tracking-tight break-keep">
                    지금은 작은 소녀 모습, 즉 <strong className="text-zinc-800 font-bold">신입</strong>입니다.
                  </p>
                </li>
                <li className="flex items-start gap-3 md:gap-4 text-left">
                  <div className="w-2 md:w-2.5 h-2 md:h-2.5 rounded-full bg-yellow-400 mt-2 md:mt-2.5 shrink-0 shadow-sm" />
                  <p className="text-lg md:text-2xl text-zinc-600 font-medium leading-relaxed tracking-tight break-keep">
                    하지만 키다리 아저씨, 즉 <strong className="text-zinc-800 font-bold">TO-BE</strong>가 되는 건 시간문제! 그날이 올 때까지 열정을 잃지 않고 꾸준히 성장하겠습니다.
                  </p>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ======================= SLIDE 3 ======================= */}
      <section className="w-full h-screen snap-start relative overflow-hidden shrink-0 bg-black">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="w-full h-full flex items-center justify-center"
        >
          <img
            src="/final.png"
            alt="열심히 일할 자신 있습니다"
            className="w-full h-full object-contain md:object-cover"
          />
        </motion.div>
      </section>

    </div>
  );
}
