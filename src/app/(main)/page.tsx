import Link from "next/link";
import { Card, CardContent } from "@/modules/shared/components/ui/card";
import { SiteHeader } from "@/modules/online-store/components/site-header";
import { SiteFooter } from "@/modules/online-store/components/site-footer";
import { products } from "@/modules/online-store/mocks/products";

const categories = [
  "Semua",
  "AlmonMix",
  "ZoyaMix",
  "Teh Pelancar ASI",
  "Kukis",
  "ASI Booster",
];

export default function Home() {
  const featured = products
    .filter(
      (product, index, list) =>
        list.findIndex((item) => item.sku === product.sku) === index,
    )
    .slice(0, 4);
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen bg-[#fff8fb] px-5 py-8 text-[#6c4735] sm:px-8 sm:py-12">
        <div className="mx-auto max-w-6xl">
          <section className="rounded-[2rem] bg-[#facbd8] px-7 py-14 sm:px-12 md:py-20">
            <div className="max-w-2xl">
              <p className="font-semibold text-[#d5557e]">
                Teman hangat untuk perjalanan Mama
              </p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
                Semua yang Mama butuhkan untuk menyusui.
              </h1>
              <p className="mt-5 max-w-xl text-lg">
                Minuman almond, sereal, teh, kukis, dan kapsul dengan panduan
                produk yang mudah dipahami.
              </p>
              <Link
                href="/catalog"
                className="mt-8 inline-flex min-h-11 items-center rounded-full bg-[#d5557e] px-7 py-3 font-heading font-bold text-black shadow-lg shadow-[#d5557e]/20"
              >
                Belanja sekarang
              </Link>
            </div>
          </section>
          <section className="py-12">
            <div className="flex flex-wrap gap-3" aria-label="Kategori produk">
              {categories.map((category, index) => (
                <span
                  key={category}
                  className={`rounded-full border-2 px-5 py-2 font-heading font-bold ${index === 0 ? "border-[#6c4735] bg-[#6c4735] text-white" : "border-[#f0c4d2] bg-white"}`}
                >
                  {category}
                </span>
              ))}
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((product) => (
                <Card key={product.sku} className="overflow-hidden">
                  <div className="flex h-44 items-center justify-center bg-[#facbd8] px-4 text-center font-heading text-lg font-bold">
                    {product.name.replace("MamaBear ", "")}
                  </div>
                  <CardContent className="p-5">
                    <h2 className="font-heading text-lg font-bold">
                      {product.name.split(" - ")[0].replace("MamaBear ", "")}
                    </h2>
                    <p className="mt-2 text-sm">
                      {product.variant} · stok {product.stock}
                    </p>
                    <p className="mt-4 font-heading text-lg font-bold">
                      Rp{product.price.toLocaleString("id-ID")}
                    </p>
                    <Link
                      href="/catalog"
                      className="mt-4 inline-flex rounded-full bg-[#d5557e] px-4 py-2 font-heading font-bold text-black"
                    >
                      Lihat produk
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
          <section className="grid gap-5 pb-12 md:grid-cols-2">
            <Card className="bg-[#6c4735] p-8 text-white">
              <CardContent className="p-0">
                <p className="text-sm font-semibold text-[#facbd8]">
                  Butuh bantuan memilih?
                </p>
                <h2 className="mt-2 text-3xl font-bold">
                  Ceritakan kebutuhan Mama.
                </h2>
                <Link
                  href="/ai-finder"
                  className="mt-6 inline-flex rounded-full bg-[#d5557e] px-5 py-3 font-heading font-bold text-black"
                >
                  Coba AI Product Finder
                </Link>
              </CardContent>
            </Card>
            <Card className="p-8">
              <CardContent className="p-0">
                <h2 className="text-2xl font-bold">
                  Panduan yang aman dan jujur
                </h2>
                <p className="mt-3">
                  AI kami membantu menemukan produk dari katalog. Pertanyaan
                  kesehatan akan diarahkan ke tim MamaBear.
                </p>
              </CardContent>
            </Card>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
