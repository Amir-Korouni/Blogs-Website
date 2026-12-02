import { ArrowRight, Mail, Sparkles, CheckCircle2 } from "lucide-react";

const communityAvatars = [
  { initials: "A", color: "bg-cyan-500" },
  { initials: "D", color: "bg-purple-500" },
  { initials: "J", color: "bg-indigo-500" },
  { initials: "T", color: "bg-pink-500" },
];

const NewsletterSection = () => {
  return (
    <section className="relative w-full overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
      {/* Background Atmosphere */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -top-20
          left-1/2
          h-96
          w-96
          -translate-x-1/2
          rounded-full
          bg-primary/20
          opacity-50
          blur-[120px]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          bottom-0
          right-0
          h-72
          w-72
          rounded-full
          bg-purple-600/10
          blur-[110px]
        "
      />

      {/* Gradient Border */}
      <div
        className="
          relative
          mx-auto
          max-w-6xl
          rounded-3xl
          bg-primary
          p-[1.5px]
          shadow-[0_0_60px_rgba(124,58,237,0.12)]
        "
      >
        {/* Main Container */}
        <div
          className="
            relative
            flex
            min-h-[480px]
            flex-col
            items-center
            justify-center
            overflow-hidden
            rounded-3xl
            bg-[var(--latest-section)]
            px-5
            py-16
            text-center
            sm:px-10
            lg:py-24
          "
        >
          {/* Decorative Grid */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              inset-0
              opacity-[0.035]
              [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
              [background-size:45px_45px]
            "
          />

          {/* Decorative Glow */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              left-1/2
              top-1/2
              h-80
              w-80
              -translate-x-1/2
              -translate-y-1/2
              rounded-full
              bg-primary/10
              blur-[100px]
            "
          />

          <div className="relative z-10 flex w-full max-w-2xl flex-col items-center gap-8">
            {/* Badge */}
            <div
              className="
                flex
                items-center
                gap-2
                rounded-full
                border
                border-primary/30
                bg-primary/10
                px-4
                py-2
                text-xs
                font-semibold
                tracking-wider
                text-primary
                sm:text-sm
              "
            >
              <Sparkles size={15} />
              DEVLOG COMMUNITY
            </div>

            {/* Heading */}
            <div className="space-y-4">
              <h2
                className="
                  text-3xl
                  font-bold
                  leading-tight
                  tracking-tight
                  sm:text-4xl
                  lg:text-5xl
                "
              >
                Stay Ahead.
                <br />
                <span>Keep Learning.</span>
              </h2>

              <p
                className="
                  mx-auto
                  max-w-lg
                  text-sm
                  leading-7
                  text-muted-foreground
                  sm:text-base
                "
              >
                Get the latest articles, development insights, and valuable
                knowledge from the DEVLOG community delivered straight to your
                inbox.
              </p>
            </div>

            {/* Community Avatars */}
            <div className="flex flex-col items-center gap-3">
              <div className="flex items-center -space-x-3">
                {communityAvatars.map((avatar, index) => (
                  <div
                    key={index}
                    className={`
                      flex
                      h-11
                      w-11
                      items-center
                      justify-center
                      rounded-full
                      border-[3px]
                      border-[var(--latest-section)]
                      ${avatar.color}
                      text-sm
                      font-bold
                      text-white
                      shadow-lg
                    `}
                  >
                    {avatar.initials}
                  </div>
                ))}

                <div
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-full
                    border-[3px]
                    border-[var(--latest-section)]
                    bg-muted
                    text-muted-foreground
                  "
                >
                  <Sparkles size={17} />
                </div>
              </div>

              <span className="text-xs text-muted-foreground">
                A community built around sharing knowledge.
              </span>
            </div>

            {/* Newsletter Form */}
            <div className="w-full max-w-xl">
              <div
                className="
                  flex
                  flex-col
                  gap-3
                  rounded-2xl
                  border
                  border-border
                  bg-background/70
                  p-2
                  shadow-2xl
                  backdrop-blur-xl
                  sm:flex-row
                  sm:rounded-full
                  sm:p-2
                "
              >
                <div className="flex min-w-0 flex-1 items-center gap-3 px-4">
                  <Mail size={19} className="shrink-0 text-muted-foreground" />

                  <input
                    type="email"
                    placeholder="Enter your email address"
                    aria-label="Email address"
                    className="
                      h-12
                      w-full
                      min-w-0
                      bg-transparent
                      text-sm
                      outline-none
                      placeholder:text-muted-foreground
                      focus-visible:ring-0
                    "
                  />
                </div>

                <button
                  type="button"
                  className="
                    group
                    flex
                    h-12
                    shrink-0
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-primary
                    px-6
                    text-sm
                    font-semibold
                    text-primary-foreground
                    transition-all
                    duration-300
                    hover:brightness-110
                    hover:shadow-[0_0_25px_rgba(124,58,237,0.35)]
                    sm:rounded-full
                  "
                >
                  Subscribe
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>
              </div>

              {/* Trust Message */}
              <div
                className="
                  mt-5
                  flex
                  items-center
                  justify-center
                  gap-2
                  text-xs
                  text-muted-foreground
                "
              >
                <CheckCircle2 size={15} className="text-primary" />
                No spam emails. Just valuable content.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
