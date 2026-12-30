import { KEY_METRICS, type KeyFeatureMetric } from "@/data/site";

function FeatureIcon({ id }: { id: KeyFeatureMetric["id"] }) {
  switch (id) {
    case "emergency":
      // Red speed-stopwatch icon matching attached graphic
      return (
        <svg
          viewBox="0 0 56 56"
          className="h-12 w-12 shrink-0"
          fill="none"
          aria-hidden="true"
        >
          {/* Speed motion lines */}
          <path
            d="M4 24H13M2 31H11M6 38H14"
            stroke="#EF333A"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Top button */}
          <path
            d="M27 8H37M32 8V14"
            stroke="#EF333A"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          {/* Diagonal crown */}
          <path
            d="M43 16L46.5 12.5"
            stroke="#EF333A"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Clock dial */}
          <circle
            cx="32"
            cy="31"
            r="16.5"
            stroke="#EF333A"
            strokeWidth="3.6"
          />
          {/* Clock hand */}
          <path
            d="M32 31L39 23.5"
            stroke="#EF333A"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <circle cx="32" cy="31" r="2.4" fill="#EF333A" />
        </svg>
      );

    case "coverage":
      // Electric Blue UK map pin matching attached graphic
      return (
        <svg
          viewBox="0 0 56 56"
          className="h-12 w-12 shrink-0"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M28 5C17.5 5 9 13.3 9 23.6C9 36.2 25.2 49.4 27.1 50.9C27.6 51.3 28.4 51.3 28.9 50.9C30.8 49.4 47 36.2 47 23.6C47 13.3 38.5 5 28 5Z"
            fill="#087BEE"
          />
          {/* Stylised Great Britain silhouette inside pin */}
          <path
            d="M28.2 12.5L30.8 14.5L30 18.2L32.6 21.8L35 26.2L34.5 29.8L36.2 31.8L34.5 33.8L29.5 34.4L24.5 35.6L22.2 34.5L24.8 32L23.5 29.5L21.5 28.2L22.5 25.5L24.6 24.4L24 21.5L26 19.2L25.5 15.8L28.2 12.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "replacements":
      // Electric Blue 4-blade commercial fan impeller matching attached graphic
      return (
        <svg
          viewBox="0 0 56 56"
          className="h-12 w-12 shrink-0"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="28"
            cy="28"
            r="22"
            fill="#087BEE"
            fillOpacity="0.16"
            stroke="#087BEE"
            strokeWidth="2.5"
          />
          {/* 4 curved impeller blades */}
          <path
            d="M28 24C27 15 33 8 41 11C45 12.6 46 18 41 22C37 25 32 25.5 28 24Z"
            fill="#087BEE"
          />
          <path
            d="M32 28C41 27 48 33 45 41C43.4 45 38 46 34 41C31 37 30.5 32 32 28Z"
            fill="#087BEE"
          />
          <path
            d="M28 32C29 41 23 48 15 45C11 43.4 10 38 15 34C19 31 24 30.5 28 32Z"
            fill="#087BEE"
          />
          <path
            d="M24 28C15 29 8 23 11 15C12.6 11 18 10 22 15C25 19 25.5 24 24 28Z"
            fill="#087BEE"
          />
          <circle
            cx="28"
            cy="28"
            r="4.5"
            fill="#071B3A"
            stroke="#47A3FF"
            strokeWidth="2.2"
          />
        </svg>
      );

    case "specialists":
      // Boxed industrial extractor fan housing icon matching attached graphic
      return (
        <svg
          viewBox="0 0 56 56"
          className="h-12 w-12 shrink-0"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="6"
            y="6"
            width="44"
            height="44"
            rx="9"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            fill="#071B3A"
          />
          {/* Corner mounting bolts */}
          <circle cx="12.5" cy="12.5" r="2" fill="#47A3FF" />
          <circle cx="43.5" cy="12.5" r="2" fill="#47A3FF" />
          <circle cx="12.5" cy="43.5" r="2" fill="#47A3FF" />
          <circle cx="43.5" cy="43.5" r="2" fill="#47A3FF" />
          {/* Inner fan shroud */}
          <circle
            cx="28"
            cy="28"
            r="14.5"
            stroke="#47A3FF"
            strokeWidth="2.6"
          />
          {/* 5 fan blades inside housing */}
          <path
            d="M28 24.5C27 18.5 31 15 35.5 17C38 18.2 37.5 22 33.5 24.2L28 24.5Z"
            fill="#FFFFFF"
          />
          <path
            d="M31.5 28C37.5 27 41 31 39 35.5C37.8 38 34 37.5 31.8 33.5L31.5 28Z"
            fill="#FFFFFF"
          />
          <path
            d="M28 31.5C29 37.5 25 41 20.5 39C18 37.8 18.5 34 22.5 31.8L28 31.5Z"
            fill="#FFFFFF"
          />
          <path
            d="M24.5 28C18.5 29 15 25 17 20.5C18.2 18 22 18.5 24.2 22.5L24.5 28Z"
            fill="#FFFFFF"
          />
          <circle cx="28" cy="28" r="3.6" fill="#087BEE" />
        </svg>
      );
  }
}

export function HeroFeatureGrid() {
  return (
    <div className="overflow-hidden rounded-2xl border border-brandBlue/40 bg-brandBlue/25 shadow-navy-elevated">
      <div className="grid grid-cols-1 gap-px md:grid-cols-2">
        {KEY_METRICS.map((item) => {
          const headlineColor =
            item.accent === "red"
              ? "text-brandRed-light"
              : item.accent === "blue"
                ? "text-brandBlue-light"
                : "text-white";

          return (
            <div
              key={item.id}
              className="bg-navy-card p-6 sm:p-7 lg:p-8 transition hover:bg-navy-mid"
            >
              {/* Top Row: Icon | Divider | Bold Metric Headline + Status Dot */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <FeatureIcon id={item.id} />

                  <div
                    className="h-11 w-px shrink-0 bg-brandBlue/35"
                    aria-hidden="true"
                  />

                  <div className="min-w-0">
                    {item.headlineSecondLine ? (
                      <div
                        className={`font-display font-black uppercase tracking-tight leading-[1.02] ${headlineColor}`}
                      >
                        <span className="block text-2xl sm:text-[28px]">
                          {item.headline}
                        </span>
                        <span className="block text-lg sm:text-xl">
                          {item.headlineSecondLine}
                        </span>
                      </div>
                    ) : (
                      <span
                        className={`block font-display text-3xl sm:text-4xl font-black uppercase tracking-tight leading-none ${headlineColor}`}
                      >
                        {item.headline}
                      </span>
                    )}
                  </div>
                </div>

                {/* Right Status Dot matching attached image */}
                <span
                  className={`h-3.5 w-3.5 shrink-0 rounded-full ${
                    item.dotColor === "red"
                      ? "bg-brandRed shadow-red-glow"
                      : "bg-brandBlue shadow-blue-glow"
                  }`}
                  aria-hidden="true"
                />
              </div>

              {/* Bottom Copy: Crisp Bold Title + Description */}
              <div className="mt-5">
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-white">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-surface-muted">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
