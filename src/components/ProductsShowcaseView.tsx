import { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Home,
  Phone,
  Sparkles,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  CONSULTANT_INFO,
  FEATURED_PRODUCTS,
  FeaturedProduct,
  PRODUCT_CATEGORY_TABS,
  ProductCategory,
} from '../data/vietinbankData';
import { SafeImage } from './SafeImage';

interface ProductsShowcaseViewProps {
  onBackHome: () => void;
}

export function ProductsShowcaseView({ onBackHome }: ProductsShowcaseViewProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [carouselIndex, setCarouselIndex] = useState<number>(0);
  const [interestedProduct, setInterestedProduct] = useState<FeaturedProduct | null>(null);
  const [zoomedPoster, setZoomedPoster] = useState<FeaturedProduct | null>(null);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return FEATURED_PRODUCTS;
    return FEATURED_PRODUCTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const safeIndex =
    filteredProducts.length > 0 ? Math.min(carouselIndex, filteredProducts.length - 1) : 0;
  const activeProduct = filteredProducts[safeIndex] ?? null;

  const handleSelectCategory = (cat: ProductCategory) => {
    setActiveCategory(cat);
    setCarouselIndex(0);
  };

  const handlePrev = () => {
    if (filteredProducts.length <= 1) return;
    setCarouselIndex((prev) => (prev - 1 + filteredProducts.length) % filteredProducts.length);
  };

  const handleNext = () => {
    if (filteredProducts.length <= 1) return;
    setCarouselIndex((prev) => (prev + 1) % filteredProducts.length);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#D71920]">
            06 · Nổi bật tại chi nhánh
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Sản phẩm dịch vụ nổi bật
          </h2>
          <p className="text-sm text-slate-600">
            Khám phá các sản phẩm, ưu đãi và tiện ích VietinBank đang được giới thiệu tại chi nhánh.
          </p>
        </div>

        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#004B8D] transition-colors hover:bg-blue-50 cursor-pointer shrink-0 whitespace-nowrap"
        >
          <Home className="h-4 w-4" />
          <span>Quay lại menu chính</span>
        </button>
      </div>

      {/* Category Filter Bar */}
      <div
        className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2"
        role="tablist"
        aria-label="Lọc nhóm sản phẩm dịch vụ"
      >
        {PRODUCT_CATEGORY_TABS.map((tab) => {
          const isActive = activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectCategory(tab.id)}
              className={`min-h-[40px] rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'bg-[#004B8D] text-white'
                  : 'bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Poster Carousel Mode */}
      {activeProduct ? (
        <div className="space-y-8">
          <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Poster Visual */}
              <div className="lg:col-span-7 relative bg-[#F4F7FB] flex items-center justify-center p-4 sm:p-6">
                <button
                  type="button"
                  onClick={() => setZoomedPoster(activeProduct)}
                  className="group relative w-full max-w-lg overflow-hidden rounded-xl border border-slate-200 bg-white cursor-pointer"
                  aria-label={`Phóng to poster ${activeProduct.title}`}
                >
                  <SafeImage
                    src={activeProduct.imageUrl}
                    alt={activeProduct.title}
                    fallbackTitle={activeProduct.title}
                    className="h-[340px] sm:h-[440px] w-full object-contain bg-white"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-900/75 px-3 py-1.5 text-xs font-medium text-white">
                    <ZoomIn className="h-3.5 w-3.5" />
                    <span>Xem ảnh lớn</span>
                  </span>
                </button>

                {filteredProducts.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Poster trước"
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-800 shadow-sm hover:bg-white cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Poster tiếp theo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-800 shadow-sm hover:bg-white cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Poster Details + CTA */}
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-slate-200">
                <div className="space-y-4">
                  <p className="text-xs font-semibold text-[#004B8D]">
                    {activeProduct.groupLabel} · Poster {safeIndex + 1}/{filteredProducts.length}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                    {activeProduct.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {activeProduct.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => setInterestedProduct(activeProduct)}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#D71920] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#b8141a] cursor-pointer"
                  >
                    <Heart className="h-4 w-4" />
                    <span>Tôi quan tâm</span>
                  </button>

                  {filteredProducts.length > 1 && (
                    <div className="flex items-center justify-center gap-2 pt-1">
                      {filteredProducts.map((p, idx) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setCarouselIndex(idx)}
                          aria-label={`Chọn poster ${p.title}`}
                          className={`h-2.5 rounded-full transition-all cursor-pointer ${
                            idx === safeIndex ? 'w-8 bg-[#004B8D]' : 'w-2.5 bg-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* All Matching Cards Grid */}
          {filteredProducts.length > 1 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredProducts.map((product, idx) => (
                <article
                  key={product.id}
                  className={`flex flex-col justify-between rounded-2xl border bg-white overflow-hidden transition-colors ${
                    idx === safeIndex ? 'border-[#004B8D]' : 'border-slate-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setCarouselIndex(idx)}
                    className="text-left cursor-pointer"
                  >
                    <SafeImage
                      src={product.imageUrl}
                      alt={product.title}
                      fallbackTitle={product.title}
                      className="h-48 w-full object-cover bg-slate-50 border-b border-slate-100"
                    />
                    <div className="p-4 space-y-1">
                      <p className="text-xs font-medium text-slate-500">{product.groupLabel}</p>
                      <h4 className="text-base font-bold text-slate-900">{product.title}</h4>
                    </div>
                  </button>
                  <div className="px-4 pb-4">
                    <button
                      type="button"
                      onClick={() => setInterestedProduct(product)}
                      className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#D71920]/30 bg-[#FFF5F5] px-4 py-2 text-xs font-bold text-[#D71920] hover:bg-[#D71920] hover:text-white transition-colors cursor-pointer"
                    >
                      <Heart className="h-3.5 w-3.5" />
                      <span>Tôi quan tâm</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 text-center space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF4FB] text-[#004B8D]">
            <Sparkles className="h-6 w-6" />
          </div>
          <div className="space-y-1.5 max-w-lg mx-auto">
            <h3 className="text-lg font-bold text-slate-900">
              Ưu đãi đang được cập nhật tại chi nhánh
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Các chương trình ưu đãi mới nhất dành cho Quý khách đang được triển khai trực tiếp tại
              quầy giao dịch VietinBank Chi nhánh Thái Nguyên.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href={CONSULTANT_INFO.phoneHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#D71920] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#b8141a]"
            >
              <Phone className="h-4 w-4" />
              <span>Liên hệ {CONSULTANT_INFO.name} – {CONSULTANT_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => handleSelectCategory('all')}
              className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Xem tất cả sản phẩm
            </button>
          </div>
        </div>
      )}

      {/* "Tôi quan tâm" Consultation Modal */}
      {interestedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setInterestedProduct(null)}
        >
          <div
            className="max-w-lg w-full rounded-2xl bg-white p-6 sm:p-7 space-y-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#D71920]">Đăng ký tư vấn sản phẩm</p>
                <h3 className="text-xl font-bold text-slate-900">{interestedProduct.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setInterestedProduct(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
                aria-label="Đóng thông báo"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="rounded-xl border border-blue-100 bg-[#F4F8FD] p-4 space-y-2.5 text-sm text-slate-700 leading-relaxed">
              <p>
                Cảm ơn Quý khách đã quan tâm đến sản phẩm/dịch vụ này. Quý khách vui lòng liên hệ
                cán bộ VietinBank tại quầy để được tư vấn chi tiết.
              </p>
              <p className="font-semibold text-slate-900">
                Hoặc liên hệ {CONSULTANT_INFO.role} {CONSULTANT_INFO.name} –{' '}
                <span className="text-[#D71920] tabular-nums">{CONSULTANT_INFO.phoneDisplay}</span>.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={CONSULTANT_INFO.phoneHref}
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#D71920] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#b8141a]"
              >
                <Phone className="h-4 w-4" />
                <span>Gọi {CONSULTANT_INFO.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => setInterestedProduct(null)}
                className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Poster Zoom Modal */}
      {zoomedPoster && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomedPoster(null)}
        >
          <div
            className="max-w-2xl w-full rounded-2xl bg-white p-4 sm:p-5 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <h4 className="text-base font-bold text-slate-900">{zoomedPoster.title}</h4>
              <button
                type="button"
                onClick={() => setZoomedPoster(null)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
                aria-label="Đóng ảnh"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <SafeImage
              src={zoomedPoster.imageUrl}
              alt={zoomedPoster.title}
              className="max-h-[75vh] w-full rounded-xl object-contain bg-slate-50"
            />
          </div>
        </div>
      )}
    </div>
  );
}
