import { COMPANY_INFO } from '../data/atacomData';

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
          <div className="md:col-span-5">
            <a
              href="#top"
              aria-label="Trang chủ ATACOM"
              className="inline-flex items-center bg-white px-3.5 py-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <img
                src="/assets/aistudio/Atacom-high-resolution-logo-transparent_3a7e1e22.png"
                alt="ATACOM — An - Thịnh - An"
                className="h-9 w-auto object-contain"
              />
            </a>
            <p className="mt-3 text-sm text-slate-300 font-medium">{COMPANY_INFO.legalName}</p>
            <p className="mt-1.5 text-xs text-slate-400 leading-relaxed max-w-md">
              {COMPANY_INFO.address}
            </p>
            <p className="mt-2 text-xs font-mono text-slate-400 tabular-nums">
              Mã số thuế: {COMPANY_INFO.taxId}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-medium text-slate-300 leading-none mb-4">Điều hướng</p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#gioi-thieu" className="hover:text-white transition-colors">
                  Giới thiệu
                </a>
              </li>
              <li>
                <a href="#thiet-bi" className="hover:text-white transition-colors">
                  Danh mục thiết bị
                </a>
              </li>
              <li>
                <a href="#quy-trinh" className="hover:text-white transition-colors">
                  Quy trình dịch vụ
                </a>
              </li>
              <li>
                <a href="#giai-phap" className="hover:text-white transition-colors">
                  Giải pháp theo quy mô
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-medium text-slate-300 leading-none mb-4">Thông tin liên hệ</p>
            <dl className="space-y-2.5 text-sm">
              <div className="flex items-baseline gap-2">
                <dt className="w-16 shrink-0 text-slate-400">Hotline:</dt>
                <dd>
                  <a
                    href={`tel:${COMPANY_INFO.hotlineRaw}`}
                    className="font-mono text-slate-200 hover:text-white tabular-nums"
                  >
                    {COMPANY_INFO.hotline}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline gap-2">
                <dt className="w-16 shrink-0 text-slate-400">Email:</dt>
                <dd>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-mono text-slate-200 hover:text-white"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline gap-2">
                <dt className="w-16 shrink-0 text-slate-400">Website:</dt>
                <dd className="text-slate-200">www.atacom.vn</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.legalName}. Bảo lưu mọi quyền.</p>
          <p>Trung thực · Sáng tạo · Trách nhiệm</p>
        </div>
      </div>
    </footer>
  );
}
