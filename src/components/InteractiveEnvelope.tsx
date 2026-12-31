import { useEffect, useState } from 'react';
import { ArrowDown, Mail } from 'lucide-react';

interface InteractiveEnvelopeProps {
  onOpenStateChange?: (isOpen: boolean) => void;
  onScrollToPhotos: () => void;
}

const LETTER_PARAGRAPHS = [
  'Ar minda es weli ise davamtavro, rom ar gitxra, ramdenad miyvarxar da ramdenad bednieri var, rom chems cxovrebashi xar.',
  'shesadzloa, yoveltvis ver vambob imas rasac vgrdznob, magram shen chemtvis dzalian bevrs nishnav. miyvars shentan laparaki, shentan sicili, shentan yofna da is patara momentebic ki, romlebic sheidzleba sxvistvis araferi iyos, magram chemtvis dzalian mnishvnelovania.',
  'chemi survilia, rom axal wels chemtan ertad yvelaze bednieri iyo. minda, rom yoveltvis gqondes motivacia, rom aisiulo yvela survili, miagwio shens miznebs da arasdros shegparvodes echvi sakutar tavshi. Me ki yoveltvis shens gverdshi viqnebi, dagexmarebi yvelafershi da mxars dagicher, rac ar unda moxdes.',
  'dzalian bevri ram gaviaret am wels, gvqonda wyenebic, chxubic da dzalian sayvareli momentebic. yvelaferis miuxedavad, imedia, rom momavali weli ufro kargi iqneba chventvis, uket gavugebt ertmanets da ufro met lamaz mogonebas davagrovebt.',
];

const LETTER_CLOSING =
  'Gilocav axal wels, chemo sicocxle! mravals daeswari da yoveltvis bednieri iyavi. Miyvarxar dzaliannn<33';

export function InteractiveEnvelope({
  onOpenStateChange,
  onScrollToPhotos,
}: InteractiveEnvelopeProps) {
  const [stage, setStage] = useState<'closed' | 'opening' | 'open'>('closed');

  useEffect(() => {
    onOpenStateChange?.(stage === 'open');
  }, [stage, onOpenStateChange]);

  const handleOpenEnvelope = () => {
    if (stage !== 'closed') return;
    setStage('opening');
    window.setTimeout(() => {
      setStage('open');
    }, 920);
  };

  const handleCloseEnvelope = () => {
    setStage('closed');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative flex w-full flex-col items-center">
      {stage !== 'open' ? (
        <div className="flex w-full max-w-2xl flex-col items-center px-2 sm:px-4">
          <div className="mb-7 text-center sm:mb-8">
            <h1 className="font-editorial text-balance text-[34px] leading-tight font-medium tracking-tight text-[#f8f4ec] sm:text-5xl md:text-6xl">
              A Letter for the New Year
            </h1>
          </div>

          {/* Interactive 3D Envelope */}
          <div className="envelope-stage relative flex w-full justify-center py-4 sm:py-6">
            {/* Soft warm halo behind envelope */}
            <div
              aria-hidden="true"
              className="candle-glow pointer-events-none absolute top-1/2 left-1/2 h-56 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d6b16d]/20 blur-3xl sm:h-72 sm:w-[440px]"
            />

            <button
              type="button"
              onClick={handleOpenEnvelope}
              aria-label="Open the New Year letter"
              className={`group relative block w-full max-w-[330px] cursor-pointer rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#d6b16d] sm:max-w-[460px] ${
                stage === 'closed' ? 'envelope-body-float' : 'envelope-body-float is-paused'
              }`}
            >
              <div className="relative aspect-[1.52/1] w-full rounded-[3px] shadow-[0_32px_70px_rgba(0,0,0,0.62)] transition-transform duration-300 ease-out group-hover:-translate-y-1">
                {/* Envelope inside back */}
                <div className="absolute inset-0 overflow-hidden rounded-[3px] bg-[#dfd3be]">
                  <div
                    className="h-full w-full"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 25%, rgba(214, 177, 109, 0.35), transparent 65%), linear-gradient(180deg, #d8cab1 0%, #c8b89b 100%)',
                    }}
                  />
                </div>

                {/* Rising peek letter sheet */}
                <div
                  className={`letter-rise paper-surface absolute right-[7%] left-[7%] top-[10%] z-10 h-[82%] rounded-[2px] border border-[#d9ccb2] px-6 py-5 shadow-md ${
                    stage === 'opening'
                      ? '-translate-y-[58%] opacity-100'
                      : 'translate-y-0 opacity-95'
                  }`}
                >
                  <div className="mx-auto flex h-full max-w-[260px] flex-col items-center justify-center text-center">
                    <span className="font-editorial text-lg italic text-[#5e4f3f] sm:text-xl">
                      Gilocav axal wels…
                    </span>
                    <div className="mt-3 h-px w-14 bg-[#c9b48a]" />
                    <span className="font-editorial mt-3 text-sm text-[#7a6957]">
                      Ar minda es weli ise davamtavro…
                    </span>
                  </div>
                </div>

                {/* Left, Right & Bottom envelope pocket flaps */}
                <svg
                  viewBox="0 0 460 302"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-[3px]"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="leftFlap" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#efe7d8" />
                      <stop offset="100%" stopColor="#e1d4be" />
                    </linearGradient>
                    <linearGradient id="rightFlap" x1="100%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#f2eadc" />
                      <stop offset="100%" stopColor="#dfd1ba" />
                    </linearGradient>
                    <linearGradient id="bottomFlap" x1="50%" y1="0%" x2="50%" y2="100%">
                      <stop offset="0%" stopColor="#f7f2e8" />
                      <stop offset="100%" stopColor="#e7dcc8" />
                    </linearGradient>
                  </defs>
                  <polygon points="0,0 230,158 0,302" fill="url(#leftFlap)" />
                  <polygon points="460,0 230,158 460,302" fill="url(#rightFlap)" />
                  <polygon points="0,302 230,144 460,302" fill="url(#bottomFlap)" />
                  <path
                    d="M 10,295 L 230,150 L 450,295"
                    fill="none"
                    stroke="rgba(181, 146, 86, 0.32)"
                    strokeWidth="1"
                  />
                </svg>

                {/* Envelope front subtle address label */}
                <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20 flex flex-col items-center px-6 text-center sm:bottom-7">
                  <span className="font-editorial text-xl italic tracking-wide text-[#5a4a3a] sm:text-2xl">
                    chem sicocxles
                  </span>
                </div>

                {/* Small postage ornament in top-right when closed */}
                <div
                  className={`pointer-events-none absolute top-4 right-4 z-30 flex h-11 w-9 flex-col items-center justify-center border border-[#c8b38c]/70 bg-[#faf6ee]/90 text-center transition-opacity duration-300 ${
                    stage === 'opening' ? 'opacity-0' : 'opacity-90'
                  }`}
                  aria-hidden="true"
                >
                  <span className="font-editorial text-[11px] font-semibold leading-none text-[#7d1f2a]">
                    2027
                  </span>
                  <div className="my-1 h-px w-5 bg-[#c8b38c]" />
                  <span className="font-ui text-[8px] tracking-wider text-[#6e5d4a]">
                    31·12
                  </span>
                </div>

                {/* 3D Top Triangular Flap */}
                <div
                  className={`envelope-flap absolute inset-x-0 top-0 z-30 h-[56%] ${
                    stage === 'opening' ? 'is-open' : ''
                  }`}
                  style={{ backfaceVisibility: 'visible' }}
                >
                  <svg
                    viewBox="0 0 460 170"
                    preserveAspectRatio="none"
                    className="h-full w-full drop-shadow-[0_10px_18px_rgba(36,29,23,0.18)]"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="topFlapGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                        <stop offset="0%" stopColor="#faf5eb" />
                        <stop offset="100%" stopColor="#e8dcc6" />
                      </linearGradient>
                    </defs>
                    <polygon points="0,0 460,0 230,166" fill="url(#topFlapGrad)" />
                    <path
                      d="M 14,4 L 230,158 L 446,4"
                      fill="none"
                      stroke="rgba(181, 146, 86, 0.36)"
                      strokeWidth="1"
                    />
                  </svg>

                  {/* Deep Burgundy Wax Seal */}
                  <div
                    className={`absolute bottom-0 left-1/2 flex h-14 w-14 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full shadow-[0_6px_18px_rgba(48,12,16,0.48)] transition-all duration-300 ease-out sm:h-16 sm:w-16 ${
                      stage === 'opening'
                        ? 'scale-75 opacity-0'
                        : 'scale-100 opacity-100 group-hover:scale-105'
                    }`}
                    style={{
                      background:
                        'radial-gradient(circle at 34% 28%, #a63442 0%, #7d1f2a 55%, #55121b 100%)',
                    }}
                  >
                    <div className="flex h-[78%] w-[78%] items-center justify-center rounded-full border border-[#d6b16d]/45">
                      <span className="font-editorial text-2xl font-medium italic leading-none text-[#f4dfba] sm:text-[28px]">
                        M
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </button>
          </div>

          {/* Quiet hint & jump to photos */}
          <div className="mt-7 flex flex-col items-center gap-4 text-center">
            <p className="font-ui text-sm text-[#e8dfd0]/90">
              {stage === 'opening' ? 'Opening letter…' : 'Tap the envelope to open'}
            </p>
            <button
              type="button"
              onClick={onScrollToPhotos}
              className="font-ui inline-flex cursor-pointer items-center gap-2 text-xs tracking-[0.1em] text-[#d6b16d] transition-colors hover:text-[#f1dab0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d6b16d]"
            >
              <span>See your gift&apos;s photos</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : (
        /* Opened Letter Monograph View */
        <article
          aria-label="New Year letter from Mari"
          className="paper-surface relative mx-auto w-full max-w-[700px] rounded-[4px] border border-[#d9c9ac]/80 px-6 py-9 text-[#241d17] shadow-[0_36px_95px_rgba(0,0,0,0.62)] sm:px-12 sm:py-14"
        >
          {/* Delicate inner frame border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 rounded-[2px] border border-[#bfa475]/35 sm:inset-4"
          />

          <div className="relative z-10">
            <header
              className="animate-letter-line mb-7 flex flex-col items-center text-center sm:mb-8"
              style={{ animationDelay: '60ms' }}
            >
              <h1 className="font-editorial text-balance text-3xl font-medium text-[#2b2017] sm:text-4xl">
                Gilocav axal wels
              </h1>
              <div className="mt-4 flex items-center gap-3 sm:mt-5">
                <span className="h-px w-10 bg-[#b89b67]/60" />
                <span className="font-editorial text-sm italic text-[#7d1f2a]">M</span>
                <span className="h-px w-10 bg-[#b89b67]/60" />
              </div>
            </header>

            <div className="space-y-4 sm:space-y-6">
              {LETTER_PARAGRAPHS.map((paragraph, index) => (
                <p
                  key={index}
                  className="animate-letter-line font-editorial break-words text-pretty text-[18px] font-normal leading-[1.68] text-[#2c231c] sm:text-[21px] sm:leading-[1.75]"
                  style={{ animationDelay: `${160 + index * 110}ms` }}
                >
                  {paragraph}
                </p>
              ))}

              <p
                className="animate-letter-line font-editorial break-words pt-2 text-[19px] font-medium leading-[1.65] text-[#7d1f2a] sm:text-[22px] sm:leading-[1.68]"
                style={{ animationDelay: `${160 + LETTER_PARAGRAPHS.length * 110}ms` }}
              >
                {LETTER_CLOSING}
              </p>
            </div>

            <footer
              className="animate-letter-line mt-9 flex flex-col items-end border-t border-[#d8c8ab]/70 pt-5 sm:mt-10 sm:pt-6"
              style={{ animationDelay: '720ms' }}
            >
              <span className="font-editorial text-2xl font-medium italic text-[#2b2017] sm:text-[28px]">
                I&apos;m your gift 🤍
              </span>
            </footer>

            {/* Actions inside bottom area below divider */}
            <div
              className="animate-letter-line mt-7 flex flex-col-reverse items-stretch justify-between gap-3 border-t border-[#e3d7c1] pt-5 sm:mt-9 sm:flex-row sm:items-center sm:gap-4 sm:pt-6"
              style={{ animationDelay: '820ms' }}
            >
              <button
                type="button"
                onClick={handleCloseEnvelope}
                className="font-ui inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#c7b38f] bg-transparent px-4 py-2.5 text-xs font-medium tracking-[0.06em] text-[#4b3e31] transition-colors hover:bg-[#ebe1ce] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7d1f2a] whitespace-nowrap shrink-0"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Fold letter</span>
              </button>

              <button
                type="button"
                onClick={onScrollToPhotos}
                className="font-ui inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#7d1f2a] px-5 py-2.5 text-xs font-medium tracking-[0.06em] text-[#f8f4ec] transition-colors hover:bg-[#661721] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7d1f2a] whitespace-nowrap shrink-0"
              >
                <span>Sheni Mari 🤍</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
      )}
    </div>
  );
}
