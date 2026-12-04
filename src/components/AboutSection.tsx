import { COMPANY_INFO, CORE_VALUES } from '../data/atacomData';

export function AboutSection() {
  return (
    <section id="gioi-thieu" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Editorial narrative */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-blue-700 tracking-wide mb-3">
              Về Công ty TNHH Thiết bị ATACOM
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 balance-text">
              Đối tác cung ứng thiết bị &amp; tích hợp hạ tầng công nghệ đáng tin cậy
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Được thành lập tại Hà Nội, {COMPANY_INFO.legalName} tập trung vào phân phối máy vi
              tính, thiết bị ngoại vi, thiết bị mạng, phần mềm thương mại và triển khai trọn gói hệ
              thống CNTT cho doanh nghiệp.
            </p>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Chúng tôi định hướng phát triển mạng lưới đối tác công nghệ bền vững bằng chất lượng
              sản phẩm chính hãng, quy trình thi công chuẩn mực và dịch vụ hậu mãi đặt sự hài lòng
              của khách hàng làm trọng tâm.
            </p>

            {/* Clean factual company registry block */}
            <dl className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-2 gap-6">
              <div>
                <dt className="text-xs text-slate-500">Mã số doanh nghiệp</dt>
                <dd className="mt-1 font-mono text-sm font-medium text-slate-900 tabular-nums">
                  {COMPANY_INFO.taxId}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Hotline tư vấn trực tiếp</dt>
                <dd className="mt-1 font-mono text-sm font-medium text-slate-900 tabular-nums">
                  {COMPANY_INFO.hotline}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-xs text-slate-500">Trụ sở chính</dt>
                <dd className="mt-1 text-sm text-slate-800 leading-snug">
                  {COMPANY_INFO.address}
                </dd>
              </div>
            </dl>
          </div>

          {/* 3 Core Values — clean numbered editorial blocks without thick left borders */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
            <div className="px-6 py-5 sm:px-8 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base font-semibold text-slate-900">
                Kim chỉ nam hoạt động
              </h3>
              <span className="text-xs text-slate-500">
                Trung thực · Sáng tạo · Trách nhiệm
              </span>
            </div>

            {CORE_VALUES.map((item) => (
              <div key={item.index} className="px-6 py-6 sm:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline">
                  <div className="sm:col-span-4 flex items-baseline gap-2.5">
                    <span className="font-mono text-xs font-medium text-blue-700 tabular-nums shrink-0">
                      {item.index}.
                    </span>
                    <h4 className="font-display text-lg font-semibold text-slate-900">
                      {item.title}
                    </h4>
                  </div>
                  <div className="sm:col-span-8">
                    <p className="text-sm font-medium text-slate-900 leading-snug">{item.summary}</p>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
