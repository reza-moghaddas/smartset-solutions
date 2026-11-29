'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Check, Cpu, X } from 'lucide-react';
import { HARDWARE_PRODUCTS, ROUTE_PREFIX, type HardwareProduct } from '@/constants/content';

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [orderProduct, setOrderProduct] = useState<HardwareProduct | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [orderEmail, setOrderEmail] = useState<string>('');
  const [orderName, setOrderName] = useState<string>('');
  const [orderSubmitting, setOrderSubmitting] = useState<boolean>(false);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [orderSuccess, setOrderSuccess] = useState<string | null>(null);

  const categories = ['All', 'Core Infrastructure', 'Surveillance', 'Environment', 'Access Control'];
  const visibleProducts =
    selectedCategory === 'All'
      ? HARDWARE_PRODUCTS
      : HARDWARE_PRODUCTS.filter((p) => p.category === selectedCategory);

  const handleOrderSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!orderProduct) return;
    setOrderError(null);
    setOrderSuccess(null);

    if (orderName.trim().length < 2) {
      setOrderError('Please enter your name or company.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(orderEmail.trim())) {
      setOrderError('Please enter a valid email address.');
      return;
    }

    setOrderSubmitting(true);
    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: orderName.trim(),
          email: orderEmail.trim(),
          pillar: 'Smart for Business',
          solutionFocus: `Hardware Order: ${orderProduct.name} (Qty ${quantity})`,
          deliveryMode: 'Hybrid Deployment',
          notes: `Hardware order request for ${quantity}x ${orderProduct.name} (${orderProduct.price} each, est. $${(
            orderProduct.priceNum * quantity
          ).toLocaleString()}).`,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setOrderError(data.error || 'Could not submit hardware order.');
      } else {
        setOrderSuccess(
          `Order inquiry logged (${data.referenceId}) for ${quantity}x ${orderProduct.name}. Confirmation sent to ${orderEmail.trim()}.`
        );
      }
    } catch {
      setOrderError('Network error while submitting order inquiry.');
    } finally {
      setOrderSubmitting(false);
    }
  };

  return (
    <div className="bg-[#FAFAFA]">
      <section className="bg-white border-b border-[#E5E7EB] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10">
          <p className="text-sm font-medium text-[#1A73E8] mb-3">Hardware &amp; Software</p>
          <h1 className="font-display font-semibold tracking-tight text-[#111318] text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.08] max-w-3xl">
            Premium hardware engineered for smart environments
          </h1>
          <p className="mt-5 text-base md:text-lg text-[#4B5563] max-w-2xl leading-relaxed">
            Explore our curated lineup of proprietary automation controllers, environmental sensors,
            and biometric security endpoints built for zero-latency local integration.
          </p>

          <div
            role="tablist"
            aria-label="Filter hardware products by category"
            className="mt-8 inline-flex items-center gap-1 p-1 bg-[#F3F4F6] rounded-lg overflow-x-auto max-w-full"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-white text-[#111318] shadow-xs'
                    : 'text-[#4B5563] hover:text-[#111318]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 border-b border-[#E5E7EB]">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {visibleProducts.map((product) => (
            <article
              key={product.id}
              className="rounded-xl border border-[#E5E7EB] bg-white overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] w-full bg-[#EFEFEF] overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <div className="flex items-center justify-between gap-4 text-xs text-[#6B7280]">
                    <span>
                      {product.category} · {product.availability}
                    </span>
                    <span className="font-mono text-base font-semibold text-[#1A73E8] tabular-nums">
                      {product.price}
                    </span>
                  </div>

                  <h2 className="mt-2 font-display text-2xl font-semibold text-[#111318]">
                    {product.name}
                  </h2>

                  <p className="mt-2.5 text-sm md:text-base leading-relaxed text-[#4B5563]">
                    {product.description}
                  </p>

                  <p className="mt-4 text-xs font-mono text-[#6B7280]">{product.specs}</p>
                </div>
              </div>

              <div className="px-6 md:px-8 py-4 border-t border-[#E5E7EB] bg-[#FAFAFA] flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#4B5563]">
                  <Cpu className="w-4 h-4 text-[#1A73E8]" />
                  <span>Ships pre-configured or standalone</span>
                </span>

                <button
                  type="button"
                  onClick={() => {
                    setOrderProduct(product);
                    setQuantity(1);
                    setOrderError(null);
                    setOrderSuccess(null);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#111318] hover:bg-[#1A73E8] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Order Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#111318] text-white">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#60A5FA] mb-2">Enterprise Volume</p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">
              Need hardware deployed at scale?
            </h2>
            <p className="mt-3 text-base text-[#D1D5DB]">
              We offer volume pricing and custom pre-flashed firmware provisioning for enterprise
              campuses, real estate developments, and corporate fleets.
            </p>
          </div>
          <Link
            href={`${ROUTE_PREFIX}/homepage#contact`}
            className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-white bg-[#1A73E8] hover:bg-[#1557B0] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <span>Contact Enterprise Sales</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {orderProduct && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[2px]"
          onClick={() => setOrderProduct(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="hardware-order-title"
        >
          <div
            className="w-full max-w-md bg-white h-full overflow-y-auto border-l border-[#E5E7EB] p-6 md:p-8 flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E5E7EB]">
                <div>
                  <p className="text-xs text-[#6B7280]">{orderProduct.category}</p>
                  <h3
                    id="hardware-order-title"
                    className="mt-1 font-display text-xl font-semibold text-[#111318]"
                  >
                    Order {orderProduct.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setOrderProduct(null)}
                  aria-label="Close hardware order drawer"
                  className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#4B5563] hover:bg-[#F3F4F6] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-5 p-4 rounded-xl bg-[#FAFAFA] border border-[#E5E7EB] flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-[#111318]">{orderProduct.name}</div>
                  <div className="text-xs text-[#6B7280] mt-0.5">{orderProduct.specs}</div>
                </div>
                <div className="font-mono text-base font-semibold text-[#1A73E8] tabular-nums">
                  {orderProduct.price}
                </div>
              </div>

              <form onSubmit={handleOrderSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label htmlFor="order-qty" className="block text-xs font-medium text-[#111318] mb-1.5">
                    Quantity
                  </label>
                  <input
                    id="order-qty"
                    type="number"
                    min={1}
                    max={500}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D1D5DB] bg-[#FAFAFA] text-[#111318] font-mono tabular-nums"
                  />
                </div>

                <div>
                  <label htmlFor="order-name" className="block text-xs font-medium text-[#111318] mb-1.5">
                    Name or Organization
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    value={orderName}
                    onChange={(e) => setOrderName(e.target.value)}
                    placeholder="Alex Mercer / Northstar Labs"
                    required
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D1D5DB] bg-[#FAFAFA] text-[#111318]"
                  />
                </div>

                <div>
                  <label htmlFor="order-email" className="block text-xs font-medium text-[#111318] mb-1.5">
                    Confirmation Email
                  </label>
                  <input
                    id="order-email"
                    type="email"
                    value={orderEmail}
                    onChange={(e) => setOrderEmail(e.target.value)}
                    placeholder="name@organization.com"
                    required
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D1D5DB] bg-[#FAFAFA] text-[#111318]"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between text-sm font-medium text-[#111318]">
                  <span>Estimated Subtotal</span>
                  <span className="font-mono text-base tabular-nums">
                    ${(orderProduct.priceNum * quantity).toLocaleString()}
                  </span>
                </div>

                {orderError && (
                  <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                    {orderError}
                  </p>
                )}

                {orderSuccess && (
                  <div className="p-3.5 rounded-lg bg-[#F0FDF4] border border-[#BBF7D0] text-xs text-[#15803D] flex items-start gap-2">
                    <Check className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{orderSuccess}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={orderSubmitting}
                  className="w-full py-3 px-4 text-sm font-medium text-white bg-[#1A73E8] hover:bg-[#1557B0] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                >
                  {orderSubmitting ? 'Submitting Order Request...' : 'Submit Hardware Order Request'}
                </button>
              </form>
            </div>

            <p className="mt-6 pt-4 border-t border-[#E5E7EB] text-xs text-[#6B7280]">
              Need immediate enterprise fulfillment? Call{' '}
              <span className="font-mono text-[#111318]">+1 (604) 721-7497</span>.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
