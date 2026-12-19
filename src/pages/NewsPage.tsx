import { FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { ALL_NEWS } from '../data/siteData';
import { NewsArticle, NewsCategory } from '../types';
import { SafeImage } from '../components/SafeImage';

interface NewsPageProps {
  onSelectArticle: (article: NewsArticle) => void;
}

const NEWS_FILTERS: NewsCategory[] = [
  'Semua',
  'Edukasi',
  'Teknologi',
  'Kemitraan',
];

export function NewsPage({ onSelectArticle }: NewsPageProps) {
  const [activeFilter, setActiveFilter] = useState<NewsCategory>('Semua');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const featuredArticle = ALL_NEWS.find((a) => a.featured);
  const gridArticles = ALL_NEWS.filter((a) => {
    if (activeFilter === 'Semua') return !a.featured;
    return a.filterCategory === activeFilter;
  });

  const handleSubscribe = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Masukkan alamat email yang valid.');
      setSubscribed(false);
      return;
    }
    setEmailError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div>
      {/* 1. Header + Filter Pills + Featured Article */}
      <section className="border-b border-[#EAEEF6] bg-white">
        <div className="mx-auto max-w-[1216px] px-5 pt-12 pb-14 sm:px-6 lg:px-8 lg:pt-16 lg:pb-16 xl:px-0">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="inline-block rounded-full bg-[#E4ECFF] px-3.5 py-1.5 text-[12px] font-bold text-[#001A53]">
                Publikasi Resmi
              </span>
              <h1 className="mt-5 text-[36px] leading-[1.1] font-extrabold tracking-[-0.03em] text-[#0F172A] sm:text-[46px] lg:text-[52px]">
                Berita, Riset &amp; Wawasan Industri
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {NEWS_FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-full px-5 py-2.5 text-[14px] font-semibold whitespace-nowrap transition-colors ${
                      isActive
                        ? 'bg-[#001A53] text-white'
                        : 'border border-[#DDE3F0] bg-[#EFF4FF] text-[#001A53] hover:bg-[#E4ECFF]'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          {activeFilter === 'Semua' && featuredArticle && (
            <div className="mt-10 rounded-[28px] border border-[#E2E8F0] bg-[#F8F9FF] p-5 sm:p-8">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-7">
                  <SafeImage
                    src={featuredArticle.image || ''}
                    alt={featuredArticle.imageAlt || featuredArticle.title}
                    className="aspect-[651/360] w-full rounded-[20px]"
                  />
                </div>
                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-block rounded-full bg-[#FDC425] px-3.5 py-1 text-[12px] font-bold text-[#001A53]">
                      {featuredArticle.badge}
                    </span>
                    <span className="text-[13px] font-medium text-[#64748B]">
                      {featuredArticle.date}
                      {featuredArticle.readTime
                        ? ` • ${featuredArticle.readTime}`
                        : ''}
                    </span>
                  </div>

                  <h2 className="mt-4 text-[26px] leading-[1.2] font-extrabold tracking-[-0.02em] text-[#0F172A] sm:text-[31px]">
                    {featuredArticle.title}
                  </h2>
                  <p className="mt-4 text-[15px] leading-[1.7] text-[#475569]">
                    {featuredArticle.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(featuredArticle)}
                    className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-bold text-[#001A53] transition-opacity hover:opacity-75"
                  >
                    <span>Baca Laporan Lengkap</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 2. Articles Grid */}
      <section className="bg-[#F8F9FF]">
        <div className="mx-auto max-w-[1216px] px-5 py-14 sm:px-6 lg:px-8 lg:py-20 xl:px-0">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {gridArticles.map((article) => (
              <article
                key={article.id}
                className="flex flex-col justify-between rounded-[20px] border border-[#E2E8F0] bg-white p-7 transition-colors hover:border-[#001A53]/30"
              >
                <div>
                  <p className="text-[12px] font-semibold text-[#64748B]">
                    {article.date} • {article.categoryLabel}
                  </p>
                  <h3 className="mt-3 text-[19px] leading-[1.32] font-extrabold text-[#0F172A]">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.68] text-[#475569]">
                    {article.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="mt-7 inline-flex w-fit items-center gap-1.5 text-[14px] font-bold text-[#001A53] transition-opacity hover:opacity-75"
                >
                  <span>Selengkapnya</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </article>
            ))}
          </div>

          {/* 3. Newsletter Subscription Box */}
          <div className="mt-14 rounded-[24px] border border-[#DDE3F0] bg-[#EFF4FF] px-7 py-10 sm:px-12 sm:py-12">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-[500px]">
                <h2 className="text-[22px] font-extrabold text-[#0F172A] sm:text-[24px]">
                  Berlangganan Buletin Riset &amp; Program VINIX7
                </h2>
                <p className="mt-2 text-[14px] leading-[1.65] text-[#475569] sm:text-[15px]">
                  Dapatkan informasi pembukaan batch magang, studi kasus teknologi,
                  dan undangan seminar industri.
                </p>
              </div>

              <div className="w-full lg:max-w-[460px]">
                <form
                  onSubmit={handleSubscribe}
                  noValidate
                  className="flex flex-col gap-3 sm:flex-row"
                >
                  <div className="relative flex-1">
                    <Mail className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (emailError) setEmailError('');
                      }}
                      placeholder="nama@perusahaan.co.id"
                      aria-label="Alamat email buletin"
                      className="h-12 w-full rounded-lg border border-[#CBD5E1] bg-white pr-4 pl-11 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#001A53] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="h-12 shrink-0 rounded-lg bg-[#001A53] px-6 text-[14px] font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#0A2E7A]"
                  >
                    Berlangganan
                  </button>
                </form>
                {emailError && (
                  <p className="mt-2 text-[13px] font-medium text-red-700">
                    {emailError}
                  </p>
                )}
                {subscribed && (
                  <p className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#001A53]">
                    <CheckCircle2 className="h-4 w-4 text-[#001A53]" />
                    <span>
                      Terima kasih! Alamat email Anda telah terdaftar untuk buletin
                      VINIX7.
                    </span>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
