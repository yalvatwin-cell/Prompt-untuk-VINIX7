import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { FAQS } from '../data/siteData';

interface ContactPageProps {
  initialTopic?: string;
}

const SERVICE_TOPICS = [
  'Pengembangan Website Korporat',
  'Kemitraan Program MSIB & Edukasi',
  'Global Internship Program',
  'Pelatihan Korporat & Project-Based Internship',
  'Implementasi AI & Otomasi Data',
  'Audit Keamanan Siber & Red Team',
];

export function ContactPage({ initialTopic }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [topic, setTopic] = useState(initialTopic || SERVICE_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialTopic) {
      setTopic(initialTopic);
    }
  }, [initialTopic]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) {
      setError('Mohon lengkapi nama lengkap Anda.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Mohon masukkan alamat email perusahaan atau kampus yang valid.');
      return;
    }
    if (!message.trim()) {
      setError('Mohon tuliskan ringkasan kebutuhan proyek atau kemitraan Anda.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setOrganization('');
    setMessage('');
    setSubmitted(false);
    setError('');
  };

  return (
    <div>
      {/* 1. Contact Main Split */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1216px] px-5 py-14 sm:px-6 lg:px-8 lg:py-20 xl:px-0">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Info Column */}
            <div className="lg:col-span-5">
              <span className="inline-block rounded-full bg-[#FDC425] px-4 py-1.5 text-[12px] font-bold text-[#001A53]">
                Konsultasi &amp; Kemitraan
              </span>
              <h1 className="mt-5 text-[36px] leading-[1.1] font-extrabold tracking-[-0.03em] text-[#0F172A] sm:text-[46px] lg:text-[50px]">
                Mari Diskusikan Kebutuhan Digital Anda
              </h1>
              <p className="mt-5 text-[16px] leading-[1.7] text-[#475569]">
                Tim konsultan teknologi dan pengelola program edukasi kami siap
                merespons pertanyaan bisnis maupun institusi pendidikan dalam 1
                hari kerja.
              </p>

              <div className="mt-9 divide-y divide-[#EAEEF6] rounded-[24px] border border-[#E2E8F0] bg-[#F8F9FF] px-7 py-2">
                <div className="flex items-start gap-4 py-5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#001A53]" />
                  <div>
                    <h2 className="text-[15px] font-bold text-[#0F172A]">
                      Kantor Pusat Yogyakarta
                    </h2>
                    <p className="mt-1 text-[14px] leading-[1.6] text-[#475569]">
                      Kolektif Coworking, Jl. Watugede No. 58, Wonorejo,
                      Sariharjo, Kabupaten Sleman, Daerah Istimewa Yogyakarta
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#001A53]" />
                  <div>
                    <h2 className="text-[15px] font-bold text-[#0F172A]">
                      Email Resmi
                    </h2>
                    <p className="mt-1 text-[14px] text-[#475569]">
                      vinix7.idn@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#001A53]" />
                  <div>
                    <h2 className="text-[15px] font-bold text-[#0F172A]">
                      Telepon &amp; WhatsApp Bisnis
                    </h2>
                    <p className="mt-1 text-[14px] text-[#475569] tabular-nums">
                      +62 877-5977-9655
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#001A53]" />
                  <div>
                    <h2 className="text-[15px] font-bold text-[#0F172A]">
                      Jam Operasional
                    </h2>
                    <p className="mt-1 text-[14px] leading-[1.6] text-[#475569]">
                      Senin – Jumat: 08.00 – 17.00 WIB
                      <br />
                      Sabtu: 08.00 – 12.00 WIB
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Consultation Form Card */}
            <div className="lg:col-span-7">
              <div className="rounded-[24px] border border-[#E2E8F0] bg-white p-7 shadow-sm sm:p-10">
                <h2 className="text-[26px] font-extrabold text-[#0F172A]">
                  Formulir Permintaan Konsultasi
                </h2>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#475569] sm:text-[15px]">
                  Lengkapi detail proyek atau program kemitraan di bawah ini agar
                  kami dapat menghubungkan Anda dengan divisi yang tepat.
                </p>

                {submitted ? (
                  <div className="mt-8 rounded-2xl border border-[#DDE3F0] bg-[#EFF4FF] p-8 text-center">
                    <CheckCircle2 className="mx-auto h-11 w-11 text-[#001A53]" />
                    <h3 className="mt-4 text-[20px] font-extrabold text-[#001A53]">
                      Pesan Konsultasi Berhasil Dikirim
                    </h3>
                    <p className="mx-auto mt-2.5 max-w-[420px] text-[14px] leading-[1.65] text-[#475569]">
                      Terima kasih, <span className="font-semibold text-[#0F172A]">{name}</span>.
                      Tim kami untuk topik{' '}
                      <span className="font-semibold text-[#0F172A]">{topic}</span>{' '}
                      akan menghubungi Anda di <span className="font-semibold text-[#0F172A]">{email}</span> dalam 1 hari kerja.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-6 rounded-lg bg-[#001A53] px-6 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#0A2E7A]"
                    >
                      Kirim Permintaan Baru
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-2 block text-[13px] font-bold text-[#0F172A]"
                        >
                          Nama Lengkap
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Contoh: Budi Santoso"
                          className="h-12 w-full rounded-lg border border-[#CBD5E1] bg-white px-4 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#001A53] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-2 block text-[13px] font-bold text-[#0F172A]"
                        >
                          Email Perusahaan / Kampus
                        </label>
                        <div className="relative">
                          <Mail className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                          <input
                            id="contact-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="nama@institusi.co.id"
                            className="h-12 w-full rounded-lg border border-[#CBD5E1] bg-white pr-4 pl-11 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#001A53] focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-org"
                          className="mb-2 block text-[13px] font-bold text-[#0F172A]"
                        >
                          Nama Perusahaan / Universitas
                        </label>
                        <input
                          id="contact-org"
                          type="text"
                          value={organization}
                          onChange={(e) => setOrganization(e.target.value)}
                          placeholder="PT / Universitas"
                          className="h-12 w-full rounded-lg border border-[#CBD5E1] bg-white px-4 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#001A53] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-topic"
                          className="mb-2 block text-[13px] font-bold text-[#0F172A]"
                        >
                          Topik Layanan
                        </label>
                        <select
                          id="contact-topic"
                          value={topic}
                          onChange={(e) => setTopic(e.target.value)}
                          className="h-12 w-full rounded-lg border border-[#CBD5E1] bg-white px-4 text-[14px] text-[#0F172A] focus:border-[#001A53] focus:outline-none"
                        >
                          {SERVICE_TOPICS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-2 block text-[13px] font-bold text-[#0F172A]"
                      >
                        Ringkasan Kebutuhan
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Ceritakan target proyek, linimasa yang diharapkan, atau jumlah peserta kemitraan..."
                        className="w-full rounded-lg border border-[#CBD5E1] bg-white px-4 py-3 text-[14px] text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#001A53] focus:outline-none"
                      />
                    </div>

                    {error && (
                      <p className="text-[13px] font-medium text-red-700">
                        {error}
                      </p>
                    )}

                    <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                      <p className="text-[12px] text-[#64748B]">
                        Data Anda dilindungi sesuai kebijakan kerahasiaan VINIX7.
                      </p>
                      <button
                        type="submit"
                        className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[#001A53] px-6 py-3.5 text-[14px] font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#0A2E7A] sm:w-auto"
                      >
                        <span>Kirim Pesan Konsultasi</span>
                        <Send className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FAQ Section */}
      <section className="border-t border-[#E6ECF7] bg-[#EFF4FF]">
        <div className="mx-auto max-w-[1216px] px-5 py-16 sm:px-6 lg:px-8 lg:py-20 xl:px-0">
          <h2 className="text-[30px] leading-[1.15] font-extrabold tracking-[-0.025em] text-[#0F172A] sm:text-[36px]">
            Pertanyaan Umum Kemitraan
          </h2>

          <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3">
            {FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-[20px] border border-[#E2E8F0] bg-white p-7"
              >
                <h3 className="text-[17px] font-extrabold text-[#0F172A]">
                  {faq.question}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.68] text-[#475569]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
