import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CategoryFilter, DEPLOYMENT_PACKAGES } from '../data/atacomData';

interface SolutionsEstimatorSectionProps {
  onApplyScopeToQuote: (category: Exclude<CategoryFilter, 'all'>, summary: string) => void;
}

const SCALE_OPTIONS = [
  { id: 'small', label: '5 – 20 nhân sự', networkAdvice: '1 Router cân bằng tải · 1–2 Wi-Fi 6 AP · Switch 24 port' },
  { id: 'medium', label: '21 – 50 nhân sự', networkAdvice: 'Router doanh nghiệp · Core Switch PoE · 3–5 Wi-Fi 6 AP · Tủ Rack 15U' },
  { id: 'large', label: 'Trên 50 nhân sự', networkAdvice: 'Firewall chuyên dụng · Switch Layer 2/3 chia VLAN · Máy chủ nội bộ & NAS' },
];

const SCOPE_ITEMS = [
  { id: 'pc', label: 'Máy tính / Laptop đồng bộ', category: 'computing' as const },
  { id: 'periph', label: 'Màn hình, Máy in & UPS', category: 'computing' as const },
  { id: 'net', label: 'Hạ tầng mạng LAN & Wi-Fi', category: 'network' as const },
  { id: 'soft', label: 'Phần mềm & Bản quyền', category: 'software' as const },
  { id: 'setup', label: 'Thi công & Lắp đặt trọn gói', category: 'network' as const },
  { id: 'measure', label: 'Đo kiểm cáp & Bảo trì định kỳ', category: 'measurement' as const },
];

export function SolutionsEstimatorSection({
  onApplyScopeToQuote,
}: SolutionsEstimatorSectionProps) {
  const [selectedScale, setSelectedScale] = useState(SCALE_OPTIONS[0].id);
  const [selectedItems, setSelectedItems] = useState<string[]>(['pc', 'net', 'setup']);

  const toggleItem = (id: string) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((item) => item !== id) : prev) : [...prev, id]
    );
  };

  const currentScale = SCALE_OPTIONS.find((s) => s.id === selectedScale) ?? SCALE_OPTIONS[0];
  const chosenLabels = SCOPE_ITEMS.filter((item) => selectedItems.includes(item.id)).map(
    (item) => item.label
  );

  const primaryCategory: Exclude<CategoryFilter, 'all'> = selectedItems.includes('net') || selectedItems.includes('setup')
    ? 'network'
    : selectedItems.includes('pc') || selectedItems.includes('periph')
      ? 'computing'
      : selectedItems.includes('soft')
        ? 'software'
        : 'measurement';

  const handleSendScope = () => {
    const summary = `Quy mô văn phòng: ${currentScale.label}. Hạng mục cần báo giá: ${chosenLabels.join(', ')}. Kiến nghị sơ bộ: ${currentScale.networkAdvice}.`;
    onApplyScopeToQuote(primaryCategory, summary);
  };

  return (
    <section id="giai-phap" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-blue-700 tracking-wide mb-2">
            Giải pháp triển khai theo quy mô
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 balance-text">
            Gói giải pháp đồng bộ cho từng giai đoạn phát triển doanh nghiệp
          </h2>
        </div>

        {/* 3 Deployment Packages */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {DEPLOYMENT_PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div className="flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                  <span className="font-mono text-blue-700 font-medium">{pkg.tier}</span>
                  <span aria-hidden="true">·</span>
                  <span>{pkg.timeline}</span>
                </div>

                <h3 className="font-display text-xl font-bold text-slate-950 leading-snug lg:min-h-[3.5rem]">
                  {pkg.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-800">{pkg.targetScale}</p>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed lg:min-h-[4.25rem]">
                  {pkg.summary}
                </p>

                <ul className="mt-5 pt-4 border-t border-slate-100 space-y-2.5">
                  {pkg.highlights.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2.5 text-sm text-slate-700 leading-snug"
                    >
                      <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" strokeWidth={2} />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() =>
                    onApplyScopeToQuote(
                      pkg.category,
                      `Yêu cầu tư vấn ${pkg.title} (${pkg.targetScale} - ${pkg.timeline}).`
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-900 bg-slate-100 hover:bg-blue-700 hover:text-white rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                >
                  Chọn gói này để báo giá
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Scope Builder */}
        <div className="mt-12 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <h3 className="font-display text-xl font-bold text-slate-950">
                Tạo nhanh bản mô tả nhu cầu trang bị CNTT
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Chọn quy mô nhân sự và các hạng mục dự kiến, ATACOM sẽ tổng hợp ngay cấu hình tham
                chiếu để gửi kèm yêu cầu báo giá.
              </p>

              <div className="mt-6">
                <p className="text-xs font-medium text-slate-700 mb-2.5">
                  1. Quy mô người dùng tại văn phòng
                </p>
                <div className="flex flex-wrap gap-2">
                  {SCALE_OPTIONS.map((scale) => {
                    const active = scale.id === selectedScale;
                    return (
                      <button
                        key={scale.id}
                        type="button"
                        onClick={() => setSelectedScale(scale.id)}
                        className={`px-4 py-2 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-blue-700 text-white border-blue-700'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {scale.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-medium text-slate-700 mb-2.5">
                  2. Hạng mục thiết bị &amp; dịch vụ cần triển khai
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SCOPE_ITEMS.map((item) => {
                    const checked = selectedItems.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-pressed={checked}
                        className={`flex items-center gap-2.5 px-3.5 py-2.5 text-left text-sm rounded-lg border transition-colors cursor-pointer ${
                          checked
                            ? 'bg-blue-50 border-blue-200 text-slate-900 font-medium'
                            : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                            checked
                              ? 'bg-blue-700 border-blue-700 text-white'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" strokeWidth={3} />}
                        </span>
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Scope Summary Panel */}
            <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-6">
              <p className="text-xs font-medium text-slate-500">Đề xuất sơ bộ từ ATACOM</p>
              <h4 className="mt-1 font-display text-lg font-bold text-slate-950">
                Cấu hình tham chiếu · {currentScale.label}
              </h4>

              <dl className="mt-4 space-y-3 text-sm border-t border-slate-200 pt-4">
                <div>
                  <dt className="text-xs text-slate-500">Hạ tầng mạng khuyến nghị</dt>
                  <dd className="mt-0.5 font-medium text-slate-900">
                    {currentScale.networkAdvice}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">
                    Hạng mục đã chọn ({chosenLabels.length})
                  </dt>
                  <dd className="mt-1 text-slate-700 leading-relaxed">
                    {chosenLabels.join(' · ')}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={handleSendScope}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
              >
                Chuyển thông số vào biểu mẫu báo giá
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
