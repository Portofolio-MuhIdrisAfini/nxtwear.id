import React from "react";
import Image from "next/image";
import Link from "next/link";
import { stripe } from "@/lib/stripe";
import Carousel from "@/components/Carousel";
import { Button } from "@/components/ui/button";

export default async function Home() {
  const products = await stripe.products.list({
    expand: ["data.default_price"],
    limit: 5,
  });

  return (
    <div>
      <section className="rounded bg-neutral-100 py-8 sm:py-12">
        <div className="mx-auto grid grid-cols-1 items-center justify-items-center gap-8 px-8 sm:px-16">
          <div className="max-w-md space-y-4">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Welcome to NXTWEAR Store</h2>
            <p className="text-neutral-600">
              Dapatkan produk terbaru dengan harga terbaik — lebih hemat, lebih
              stylish, lebih cepat habis!
            </p>
            <Button asChild variant="default" className="inline-flex items-center justify-center rounded-full px-6 py-3 bg-black text-white">
              <Link href="/products" className="inline-flex items-center justify-center rounded-full px-6 py-3">Browse All Products</Link>
            </Button>
          </div>

          <div>
            <Image
              alt="Hero Image"
              width={450}
              height={450}
              src={products.data[0].images[0]}
              className="rounded"
            />
          </div>
        </div>
      </section>

      <section className="py-8">
        <Carousel products={products.data}/>
      </section>
    </div>
  );
}
