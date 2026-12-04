import { FormEvent, useEffect, useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { CategoryFilter, COMPANY_INFO } from '../data/atacomData';

interface ContactSectionProps {
  preselectedCategory: Exclude<CategoryFilter, 'all'>;
  prefilledNote: string;
  selectionTimestamp: number;
}

const CATEGORY_OPTIONS: { value: Exclude<CategoryFilter, 'all'>; label: string }[] = [
  { value: 'computing', label: 'Máy tính, Workstation & Thiết bị ngoại vi' },
  { value: 'network', label: 'Hạ tầng Mạng, Server & Wi-Fi Doanh nghiệp' },
  { value: 'software', label: 'Phần mềm Thương mại & Bản quyền' },
  { value: 'measurement', label: 'Thiết bị Điện tử, Quang học & Đo lường' },
];

export function ContactSection({
  preselectedCategory,
  prefilledNote,
  selectionTimestamp,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [category, setCategory] = useState<Exclude<CategoryFilter, 'all'>>(preselectedCategory);
  const [message, setMessage] = useState(prefilledNote);
  const [errors, setErrors] = useState<{ name?: string; contact?: string; message?: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    if (selectionTimestamp > 0) {
      setCategory(preselectedCategory);
      if (prefilledNote) {
        setMessage(prefilledNote);
      }
      setSubmitted(false);
    }
  }, [preselectedCategory, prefilledNote, selectionTimestamp]);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const validateAndSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; contact?: string; message?: string } = {};

    if (!name.trim()) {
      nextErrors.name = 'Vui lòng nhập họ tên người liên hệ.';
    }

    const cleanPhone = phone.replace(/[\s.-]/g, '');
    const phoneValid = /^(0|\+84)[0-9]{8,10}$/.test(cleanPhone);
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

    if (!phone.trim() && !email.trim()) {
      nextErrors.contact = 'Vui lòng nhập số điện thoại hoặc email để ATACOM phản hồi.';
    } else if (phone.trim() && !phoneValid) {
      nextErrors.contact = 'Số điện thoại chưa đúng định dạng Việt Nam (VD: 0989803993).';
    } else if (email.trim() && !emailValid) {
      nextErrors.contact = 'Địa chỉ email chưa hợp lệ.';
    }

    if (!message.trim()) {
      nextErrors.message = 'Vui lòng mô tả ngắn nhu cầu thiết bị hoặc dịch vụ cần báo giá.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <section id="lien-he" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left column: Direct contact channels */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-blue-700 tracking-wide mb-2">
              Liên hệ trực tiếp
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 balance-text">
              Nhận tư vấn kỹ thuật &amp; báo giá chi tiết trong ngày
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Quý doanh nghiệp có thể gửi yêu cầu qua biểu mẫu bên cạnh hoặc liên hệ trực tiếp với
              bộ phận tư vấn kinh doanh &amp; kỹ thuật của ATACOM.
            </p>

            <div className="mt-8 border-t border-slate-200 divide-y divide-slate-200">
              {/* Hotline */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  <Phone className="w-4 h-4 text-blue-700 mt-1 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Hotline / Zalo tư vấn</p>
                    <a
                      href={`tel:${COMPANY_INFO.hotlineRaw}`}
                      className="font-mono text-base font-semibold text-slate-900 hover:text-blue-700 tabular-nums"
                    >
                      {COMPANY_INFO.hotline}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('hotline', COMPANY_INFO.hotlineRaw)}
                  className="inline-flex items-center justify-center gap-1.5 min-w-[116px] px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedField === 'hotline' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-blue-700" />
                      Đã sao chép
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Sao chép
                    </>
                  )}
                </button>
              </div>

              {/* Email */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-blue-700 mt-1 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Email tiếp nhận hồ sơ &amp; báo giá</p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="font-mono text-sm sm:text-base font-medium text-slate-900 hover:text-blue-700 break-all"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', COMPANY_INFO.email)}
                  className="inline-flex items-center justify-center gap-1.5 min-w-[116px] px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-blue-700" />
                      Đã sao chép
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Sao chép
                    </>
                  )}
                </button>
              </div>

              {/* Address & Tax ID */}
              <div className="py-4 flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  <MapPin className="w-4 h-4 text-blue-700 mt-1 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Địa chỉ trụ sở</p>
                    <p className="text-sm text-slate-800 leading-relaxed mt-0.5">
                      {COMPANY_INFO.address}
                    </p>
                    <p className="mt-2 text-xs text-slate-500 font-mono tabular-nums">
                      MST: {COMPANY_INFO.taxId}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('tax', COMPANY_INFO.taxId)}
                  className="inline-flex items-center justify-center gap-1.5 min-w-[116px] px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedField === 'tax' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-blue-700" />
                      Đã sao chép
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Sao chép MST
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right column: Lead Capture Form */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8">
            {submitted ? (
              <div className="py-8 text-center max-w-md mx-auto">
                <div className="w-12 h-12 rounded-full bg-blue-50 border border-blue-200 text-blue-700 flex items-center justify-center mx-auto mb-4">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-slate-950">
                  Đã ghi nhận yêu cầu báo giá
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Cảm ơn <span className="font-medium text-slate-900">{name}</span>. Chuyên viên kỹ
                  thuật ATACOM sẽ liên hệ qua{' '}
                  <span className="font-mono text-slate-900">{phone || email}</span> trong thời gian
                  làm việc để tư vấn chi tiết.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Gửi thêm yêu cầu khác
                  </button>
                  <a
                    href={`tel:${COMPANY_INFO.hotlineRaw}`}
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap"
                  >
                    Gọi ngay {COMPANY_INFO.hotline}
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={validateAndSubmit} noValidate className="space-y-5">
                <div className="border-b border-slate-200 pb-4">
                  <h3 className="font-display text-lg font-bold text-slate-950">
                    Biểu mẫu yêu cầu tư vấn &amp; báo giá
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Thông tin được tiếp nhận trực tiếp bởi bộ phận kinh doanh ATACOM.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Họ và tên <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="VD: Trần Minh Đức"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Tên công ty / Đơn vị
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="VD: Công ty CP Công nghệ..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Số điện thoại <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="VD: 0989803993"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Email nhận báo giá
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ten@congty.vn"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                    />
                  </div>
                </div>
                {errors.contact && (
                  <p className="-mt-2 text-xs text-red-600">{errors.contact}</p>
                )}

                <div>
                  <label
                    htmlFor="contact-category"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Nhóm sản phẩm / Dịch vụ quan tâm
                  </label>
                  <select
                    id="contact-category"
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as Exclude<CategoryFilter, 'all'>)
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                  >
                    {CATEGORY_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Chi tiết nhu cầu / Số lượng dự kiến <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="VD: Cần báo giá 15 bộ máy tính văn phòng, 2 bộ phát Wi-Fi và thi công mạng LAN tại Cầu Giấy..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    Hoặc gửi trực tiếp tới{' '}
                    <span className="font-mono text-slate-700">{COMPANY_INFO.email}</span>
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                  >
                    Gửi yêu cầu báo giá
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
