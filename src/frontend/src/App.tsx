import { useEffect, useRef, useState } from "react";

// ─────────────────────────────────────────────────────────
// Kuromi-face tiled background (data-URI SVG)
// ─────────────────────────────────────────────────────────
const kuromiFaceSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'>
  <!-- Face -->
  <ellipse cx='60' cy='72' rx='30' ry='28' fill='white' stroke='#333' stroke-width='2.5'/>
  <!-- Big bow -->
  <g fill='#1a1a1a'>
    <!-- left wing -->
    <path d='M28 28 Q14 18 18 32 Q22 46 36 40 Q44 36 44 30 Z'/>
    <!-- right wing -->
    <path d='M92 28 Q106 18 102 32 Q98 46 84 40 Q76 36 76 30 Z'/>
    <!-- center knot -->
    <ellipse cx='60' cy='32' rx='10' ry='8'/>
    <!-- small bow on top of big bow -->
    <path d='M52 14 Q46 8 50 16 Q54 22 60 18 Q66 22 70 16 Q74 8 68 14 Z'/>
    <ellipse cx='60' cy='16' rx='4' ry='3'/>
  </g>
  <!-- Band connecting bow to head -->
  <rect x='54' y='36' width='12' height='10' rx='3' fill='#1a1a1a'/>
  <!-- Eyes -->
  <ellipse cx='50' cy='70' rx='4.5' ry='5' fill='#1a1a1a'/>
  <ellipse cx='70' cy='70' rx='4.5' ry='5' fill='#1a1a1a'/>
  <circle cx='52' cy='68' r='1.5' fill='white'/>
  <circle cx='72' cy='68' r='1.5' fill='white'/>
  <!-- Tiny nose -->
  <ellipse cx='60' cy='79' rx='2' ry='1.5' fill='#e599ae'/>
  <!-- Small mouth -->
  <path d='M55 83 Q60 87 65 83' stroke='#c07' stroke-width='1.5' fill='none' stroke-linecap='round'/>
</svg>`;

const kuromiBg = `url("data:image/svg+xml,${encodeURIComponent(kuromiFaceSvg)}")`;

// ─────────────────────────────────────────────────────────
// Envelope data
// ─────────────────────────────────────────────────────────
const ENVELOPES = [
  {
    id: 1,
    situation: "...You are angry",
    letter:
      "I know it's difficult to stay with me and I again I did anything stupid huh just remember that even I make you mad I still love you the most and I swear to god he will come to you saying sorry and i swear he will make you feel good again believe in him and also he will never give up on you now wait for him to come back ;)",
  },
  {
    id: 2,
    situation: "...You feel sad",
    letter:
      "Ohhh if you are seeing this that means somehow Im not there when you are feeling low or sad Im sorry for that but however you feel right now Im here you can reach out me later but hear me out you are a absolutely beautiful and kind person and no one in the world is more beautiful and kinder than you and i know this distance kills us but still inwill support you even the world is against you i will understand you if no one will I will be your skin if you try to cut your self and no matter how the worse is the situation you and yousuf can overcome them easily you can do it my dear so my love i will be on my way to call you :)",
  },
  {
    id: 3,
    situation: "...When bored",
    letter:
      "Ohhh you are bored huh so what we can do now we can do a lot of things if I am not present so there are also so may things that you can do you can crochet and play roblox or play Skullgirls or just watch one of your favourite k drama my love there is so much things to do you can write your novel too and study if you wanna Gehe :p",
  },
  {
    id: 4,
    situation: "...You feel demotivated",
    letter: `Begam jannn hear me out it's okay to feel something like that but you know What separates yoh from the people around you is that even if you are demotivated you do things and take care of things that you can do later so you are an great person like "Im very intellectual person" hehe cause you are babe just remember you can do it there is no one else who can do it but you you are special the chosen one (for me) Gehe now show them why you are better ;)`,
  },
  {
    id: 5,
    situation: "...When you are crying",
    letter:
      "Sara myy dear first thing try to breathe calmly jannnn as I say breathe then exhale do it okay dear now inhale\u2026\u2026\u2026 now imagine you are taking out the heaviness from your chest while exhaling now exhalee\u2026\u2026 my love tey to do it minimum 5 times my love ig you cough drink some water okay dearrr?. Ik you are here cause I'm not available to you so you will listen to me (Quran kasam) so now calm down good girl see how strong you are see you calmed yourself without me you've grown strong stand proud my love now my love even if me or any one kese made you cry i or that person is very wrong Thwy should be punished including me too dear so pls calm down drink some water and think something positive okay and call me if you can (call me rn) I'll make sure you will feel okay :)",
  },
  {
    id: 6,
    situation: "...Your dad says something bad",
    letter:
      "See Ky dear I know how frustrating it could be because of your father they have grown they can't think like us like we do but I am on your side as always my love Thwy are wrong not you my dear they say dont believe in their words his words are shallow like his ego so leave him and continue what were you doing",
  },
  {
    id: 7,
    situation: "...Your sister says something",
    letter:
      "My love always remember she thinks she is queen but she needs a reality u check on herself mt dear think how she lived her life and see her mental and physical condition now she has done so many sins and your mom she always glaze her cause she don't know the reality of her princess ket it be my love when I will be present with you as your fiancé or husband i will never ever in my life ket someone say something bad about you cause you are my wife i will make sure to shut her mouth up you are way better then her in looks in body (idk how her body is bu i do know she is fat) you are better at in cooking like you are overall better in everythingket her bark my love you are the real queen",
  },
  {
    id: 8,
    situation: "...When you feel happy",
    letter:
      "I idk what the reason but I do know that you are feeling so good right now and now leta enjoy our good time even if I am not present like damm celebrate it my love i love it when you are happy think of it is like you are making me happy i loveee youu so muchhhh",
  },
  {
    id: 9,
    situation: "...When your brother says something",
    letter:
      "Sara Idk why your brother is like this that he cause you to come here to see this letter i dont jate your brother but how a brother can say such things to his sister like cant think about it i would never do that even he is educated amd hestilss acts like this he is so bad at being a big brother and remember how he use to say mean to you just for fun and make you look bad like sak wtf ket you brother be and call me asap my dear i will assure you i lovee you so muchhhh",
  },
  {
    id: 10,
    situation: "...When you need me",
    letter:
      "Sara Im really sorry that I am not here present with you rn but anything you are feeling right now i will make sure to make you feel allright by my premise i love you so much and whoever is reading this letter lovee you the moreeee and I will always love you more mt begam jannn i cant unlove you and I will not give up on you",
  },
];

// emoji accent for each envelope
const envelopeEmojis = [
  "💢",
  "💙",
  "🎮",
  "💪",
  "💧",
  "😤",
  "👑",
  "🌟",
  "😤",
  "💖",
];

// ─────────────────────────────────────────────────────────
// Gift Box (Section 1)
// ─────────────────────────────────────────────────────────
const GiftBox = () => {
  const [opened, setOpened] = useState(false);
  const [showText, setShowText] = useState(false);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    setTimeout(() => setShowText(true), 650);
  };

  return (
    <section className="flex flex-col items-center justify-center pt-16 pb-10 px-4">
      {/* Instruction */}
      {!opened && (
        <p
          className="font-inter text-sm mb-6"
          style={{ color: "oklch(0.50 0.06 355)", letterSpacing: "0.08em" }}
        >
          ✨ tap to open ✨
        </p>
      )}

      {/* Gift box container */}
      <button
        type="button"
        onClick={handleOpen}
        aria-label="Open the gift box"
        data-ocid="gift.open_modal_button"
        style={{
          background: "none",
          border: "none",
          cursor: opened ? "default" : "pointer",
          padding: 0,
          position: "relative",
          width: 160,
          height: 200,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-end",
        }}
      >
        {/* Lid */}
        <div
          className={opened ? "lid-open" : ""}
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: 172,
            height: 52,
            zIndex: 10,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* bow on lid */}
          <div style={{ position: "relative", zIndex: 12, marginBottom: -4 }}>
            {/* left loop */}
            <div
              style={{
                position: "absolute",
                left: -24,
                top: -12,
                width: 28,
                height: 20,
                borderRadius: "50% 50% 50% 10%",
                background: "oklch(0.58 0.16 355)",
                transform: "rotate(-30deg)",
              }}
            />
            {/* right loop */}
            <div
              style={{
                position: "absolute",
                right: -24,
                top: -12,
                width: 28,
                height: 20,
                borderRadius: "50% 50% 10% 50%",
                background: "oklch(0.58 0.16 355)",
                transform: "rotate(30deg)",
              }}
            />
            {/* center knot */}
            <div
              style={{
                width: 16,
                height: 16,
                borderRadius: "50%",
                background: "oklch(0.52 0.18 355)",
                position: "relative",
                zIndex: 13,
              }}
            />
          </div>
          {/* Lid body */}
          <div
            style={{
              width: "100%",
              height: 44,
              borderRadius: "10px 10px 0 0",
              background:
                "linear-gradient(135deg, oklch(0.82 0.10 358), oklch(0.68 0.16 355))",
              boxShadow: "0 -2px 12px oklch(0.58 0.16 355 / 0.3)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* ribbon stripe on lid */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                transform: "translateX(-50%)",
                width: 14,
                height: "100%",
                background: "oklch(0.58 0.16 355)",
                opacity: 0.6,
              }}
            />
          </div>
        </div>

        {/* Box body */}
        <div
          style={{
            width: 160,
            height: 140,
            borderRadius: "0 0 14px 14px",
            background:
              "linear-gradient(135deg, oklch(0.88 0.08 5), oklch(0.78 0.12 358))",
            boxShadow:
              "0 12px 40px oklch(0.58 0.16 355 / 0.30), inset 0 1px 0 rgba(255,255,255,0.4)",
            position: "relative",
            overflow: "hidden",
            flexShrink: 0,
          }}
        >
          {/* vertical ribbon */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              width: 14,
              height: "100%",
              background: "oklch(0.58 0.16 355 / 0.55)",
            }}
          />
          {/* horizontal ribbon */}
          <div
            style={{
              position: "absolute",
              top: "38%",
              left: 0,
              right: 0,
              height: 14,
              background: "oklch(0.58 0.16 355 / 0.55)",
            }}
          />
          {/* polka dots */}
          {[15, 45, 75, 110, 130].map((left, i) => (
            <div
              key={left}
              style={{
                position: "absolute",
                left,
                top: [20, 90, 50, 110, 25][i],
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "white",
                opacity: 0.35,
              }}
            />
          ))}
        </div>

        {/* Tag */}
        {!opened && (
          <div
            style={{
              position: "absolute",
              right: -36,
              top: 58,
              background: "oklch(0.97 0.018 38)",
              border: "1.5px solid oklch(0.83 0.07 5)",
              borderRadius: 8,
              padding: "4px 10px",
              fontSize: 11,
              fontFamily: "'Playfair Display', serif",
              fontWeight: 600,
              color: "oklch(0.50 0.06 355)",
              boxShadow: "0 2px 8px oklch(0.58 0.16 355 / 0.18)",
              whiteSpace: "nowrap",
            }}
          >
            Open Me
            {/* tiny string */}
            <div
              style={{
                position: "absolute",
                left: -10,
                top: "50%",
                width: 10,
                height: 1,
                background: "oklch(0.83 0.07 5)",
              }}
            />
          </div>
        )}
      </button>

      {/* OPEN WHEN reveal */}
      {showText && (
        <div
          className="open-when-reveal flex flex-col items-center"
          style={{ marginTop: 28 }}
        >
          <h1
            className="font-playfair"
            style={{
              fontSize: "clamp(2.4rem, 8vw, 3.8rem)",
              fontWeight: 700,
              color: "oklch(0.52 0.18 355)",
              letterSpacing: "0.10em",
              textShadow: "0 2px 16px oklch(0.58 0.16 355 / 0.30)",
            }}
          >
            OPEN WHEN
          </h1>
          <span style={{ fontSize: 32, marginTop: 4 }}>💖</span>
          <p
            className="font-inter"
            style={{
              color: "oklch(0.50 0.06 355)",
              marginTop: 10,
              fontSize: 14,
              letterSpacing: "0.05em",
            }}
          >
            scroll down to find your letter
          </p>
        </div>
      )}
    </section>
  );
};

// ─────────────────────────────────────────────────────────
// Single Envelope Card
// ─────────────────────────────────────────────────────────
const EnvelopeCard = ({
  situation,
  emoji,
  index,
  onClick,
}: {
  situation: string;
  emoji: string;
  index: number;
  onClick: () => void;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ opacity: visible ? undefined : 0 }}>
      <button
        type="button"
        onClick={onClick}
        data-ocid={`envelope.open_modal_button.${index}`}
        className={`envelope-hover w-full text-left ${visible ? "scroll-reveal" : ""}`}
        style={{
          animationDelay: `${index * 0.07}s`,
          background:
            "linear-gradient(160deg, oklch(0.99 0.010 38) 0%, oklch(0.96 0.018 38) 100%)",
          border: "1.5px solid oklch(0.83 0.07 5)",
          borderRadius: 18,
          boxShadow: "0 6px 24px oklch(0.58 0.16 355 / 0.14)",
          padding: 0,
          overflow: "hidden",
          cursor: "pointer",
          position: "relative",
          display: "block",
        }}
        aria-label={`Open letter: ${situation}`}
      >
        {/* V-flap at top */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 52,
            overflow: "hidden",
            pointerEvents: "none",
          }}
        >
          <svg
            width="100%"
            height="52"
            viewBox="0 0 420 52"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 0 L210 44 L420 0 Z"
              fill="oklch(0.92 0.040 5)"
              stroke="oklch(0.83 0.07 5)"
              strokeWidth="1"
            />
          </svg>
        </div>

        {/* Floral corner accents (top-left, top-right, bottom-left, bottom-right) */}
        {[
          { corner: "top-left", style: { top: 8, left: 10 } },
          { corner: "top-right", style: { top: 8, right: 10 } },
          { corner: "bottom-left", style: { bottom: 8, left: 10 } },
          { corner: "bottom-right", style: { bottom: 8, right: 10 } },
        ].map(({ corner, style }) => (
          <svg
            key={corner}
            aria-hidden="true"
            width="22"
            height="22"
            viewBox="0 0 22 22"
            style={{ position: "absolute", opacity: 0.45, ...style }}
          >
            <circle cx="11" cy="11" r="3" fill="oklch(0.62 0.14 358)" />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse
                key={deg}
                cx={11 + 6 * Math.cos((deg * Math.PI) / 180)}
                cy={11 + 6 * Math.sin((deg * Math.PI) / 180)}
                rx="2.5"
                ry="1.5"
                fill="oklch(0.80 0.10 5)"
                transform={`rotate(${deg} ${11 + 6 * Math.cos((deg * Math.PI) / 180)} ${11 + 6 * Math.sin((deg * Math.PI) / 180)})`}
              />
            ))}
          </svg>
        ))}

        {/* Content */}
        <div
          style={{
            paddingTop: 64,
            paddingBottom: 20,
            paddingLeft: 40,
            paddingRight: 40,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
          }}
        >
          {/* wax seal */}
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              background:
                "radial-gradient(circle at 38% 38%, oklch(0.72 0.14 358), oklch(0.52 0.18 355))",
              boxShadow: "0 2px 8px oklch(0.52 0.18 355 / 0.45)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
              flexShrink: 0,
            }}
          >
            {emoji}
          </div>

          <p
            className="font-playfair text-center"
            style={{
              fontSize: 17,
              fontWeight: 600,
              color: "oklch(0.25 0.05 355)",
              lineHeight: 1.3,
            }}
          >
            Open When
          </p>
          <p
            className="font-dancing text-center"
            style={{
              fontSize: 22,
              color: "oklch(0.52 0.18 355)",
              lineHeight: 1.2,
            }}
          >
            {situation.replace("...", "")}
          </p>

          <div
            className="font-inter"
            style={{
              fontSize: 11,
              letterSpacing: "0.12em",
              color: "oklch(0.62 0.14 358)",
              textTransform: "uppercase",
              marginTop: 2,
            }}
          >
            click to open
          </div>
        </div>

        {/* Bottom airmail stripe */}
        <div
          aria-hidden="true"
          style={{
            height: 8,
            background:
              "repeating-linear-gradient(90deg, oklch(0.62 0.14 358) 0px, oklch(0.62 0.14 358) 18px, white 18px, white 26px, oklch(0.48 0.06 250) 26px, oklch(0.48 0.06 250) 44px, white 44px, white 52px)",
            opacity: 0.55,
          }}
        />
      </button>
    </div>
  );
};

// ─────────────────────────────────────────────────────────
// Letter Modal
// ─────────────────────────────────────────────────────────
const LetterModal = ({
  situation,
  letter,
  onClose,
}: {
  situation: string;
  letter: string;
  onClose: () => void;
}) => {
  // close on backdrop click
  const handleBackdrop = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  // close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div
      data-ocid="letter.modal"
      onClick={handleBackdrop}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        background: "oklch(0.52 0.18 355 / 0.45)",
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
      }}
    >
      <div
        className="modal-animate"
        style={{
          width: "min(520px, 92vw)",
          maxHeight: "85vh",
          display: "flex",
          flexDirection: "column",
          borderRadius: 20,
          overflow: "hidden",
          boxShadow:
            "0 24px 64px oklch(0.20 0.08 355 / 0.40), 0 0 0 1px oklch(0.83 0.07 5)",
        }}
      >
        {/* Header ribbon */}
        <div
          style={{
            background:
              "linear-gradient(90deg, oklch(0.62 0.14 358), oklch(0.52 0.18 355))",
            padding: "14px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
          }}
        >
          <div>
            <p
              className="font-inter"
              style={{
                fontSize: 10,
                letterSpacing: "0.15em",
                color: "rgba(255,255,255,0.7)",
                textTransform: "uppercase",
              }}
            >
              Open When
            </p>
            <p
              className="font-playfair"
              style={{
                fontSize: 18,
                fontWeight: 700,
                color: "white",
                lineHeight: 1.2,
              }}
            >
              {situation}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            data-ocid="letter.close_button"
            aria-label="Close letter"
            style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.20)",
              border: "1.5px solid rgba(255,255,255,0.35)",
              color: "white",
              fontSize: 16,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              lineHeight: 1,
            }}
          >
            ✕
          </button>
        </div>

        {/* Paper body */}
        <div
          style={{
            background:
              "linear-gradient(170deg, oklch(0.99 0.008 38) 0%, oklch(0.97 0.014 38) 50%, oklch(0.96 0.020 38) 100%)",
            overflowY: "auto",
            padding: "28px 28px 32px",
            position: "relative",
          }}
        >
          {/* faint ruled lines */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "repeating-linear-gradient(transparent, transparent 28px, oklch(0.83 0.07 5 / 0.30) 28px, oklch(0.83 0.07 5 / 0.30) 29px)",
              backgroundPositionY: "44px",
              pointerEvents: "none",
            }}
          />
          {/* left margin line */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: 52,
              width: 1,
              background: "oklch(0.75 0.10 5 / 0.25)",
              pointerEvents: "none",
            }}
          />

          <p
            className="font-dancing"
            style={{
              fontSize: 20,
              lineHeight: 1.85,
              color: "oklch(0.22 0.05 30)",
              position: "relative",
              zIndex: 1,
              marginLeft: 20,
            }}
          >
            {letter}
          </p>

          <p
            className="font-dancing"
            style={{
              marginTop: 24,
              fontSize: 22,
              color: "oklch(0.52 0.18 355)",
              textAlign: "right",
              position: "relative",
              zIndex: 1,
            }}
          >
            With all my love 💖
          </p>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────
// Footer
// ─────────────────────────────────────────────────────────
const Footer = () => (
  <footer className="py-10 text-center">
    <p className="font-inter text-xs" style={{ color: "oklch(0.55 0.07 355)" }}>
      Made with 💖 &nbsp;·&nbsp;
      <a
        href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: "oklch(0.52 0.18 355)", textDecoration: "underline" }}
      >
        Built with love using caffeine.ai
      </a>
      &nbsp;© {new Date().getFullYear()}
    </p>
  </footer>
);

// ─────────────────────────────────────────────────────────
// App
// ─────────────────────────────────────────────────────────
export default function App() {
  const [activeEnvelope, setActiveEnvelope] = useState<
    (typeof ENVELOPES)[0] | null
  >(null);

  return (
    <div
      style={{
        minHeight: "100vh",
        position: "relative",
        background: "#F7D6DE",
      }}
    >
      {/* Kuromi tiled background pattern */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          backgroundImage: kuromiBg,
          backgroundSize: "120px 120px",
          backgroundRepeat: "repeat",
          opacity: 0.08,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <main
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 560,
          margin: "0 auto",
          paddingBottom: 20,
        }}
      >
        {/* Section 1: Gift Box */}
        <GiftBox />

        {/* Divider */}
        <div
          aria-hidden="true"
          style={{
            margin: "0 40px 32px",
            height: 1,
            background:
              "linear-gradient(90deg, transparent, oklch(0.62 0.14 358 / 0.4), transparent)",
          }}
        />

        {/* Section 2: Envelopes */}
        <section
          aria-label="Open When letters"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            padding: "0 20px",
          }}
        >
          <h2
            className="font-playfair text-center"
            style={{
              fontSize: "clamp(1.5rem, 5vw, 2rem)",
              fontWeight: 700,
              color: "oklch(0.42 0.14 355)",
              marginBottom: 8,
              letterSpacing: "0.04em",
            }}
          >
            Your Letters 💌
          </h2>

          {ENVELOPES.map((env, i) => (
            <EnvelopeCard
              key={env.id}
              situation={env.situation}
              emoji={envelopeEmojis[i]}
              index={i + 1}
              onClick={() => setActiveEnvelope(env)}
            />
          ))}
        </section>

        <Footer />
      </main>

      {/* Modal */}
      {activeEnvelope && (
        <LetterModal
          situation={activeEnvelope.situation}
          letter={activeEnvelope.letter}
          onClose={() => setActiveEnvelope(null)}
        />
      )}
    </div>
  );
}
