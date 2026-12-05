import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { siteContent } from '../content';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { ImagePlaceholder } from './ui/ImagePlaceholder';
import { SectionHeading } from './ui/SectionHeading';

export function MerchStore() {
  const { merch } = siteContent;
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <section id="merch" tabIndex={-1} aria-labelledby="merch-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="merch-heading"
          eyebrow={merch.eyebrow}
          title={merch.heading}
          subtitle={merch.subtitle}
        />

        {selectedProduct && (
          <div
            role="status"
            aria-live="polite"
            className="mx-auto mb-8 max-w-2xl rounded-xl border border-[var(--color-accent-pink)]/40 bg-[var(--color-accent-pink)]/10 px-4 py-3 text-center text-sm text-white"
          >
            <strong className="text-[var(--color-accent-cyan)]">{selectedProduct}:</strong>{' '}
            {merch.demoToastMessage}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {merch.products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <Card className="flex h-full flex-col p-4">
                <ImagePlaceholder
                  label={product.image.label}
                  size={product.image.size}
                  aspectRatio={product.image.aspectRatio}
                  badge={product.badge}
                />

                <div className="mt-4 flex flex-1 flex-col justify-between gap-4">
                  <div>
                    <h3 className="font-display text-base font-bold text-white">
                      {product.name}
                    </h3>
                    <p className="mt-1 font-display text-lg font-extrabold text-[var(--color-accent-cyan)]">
                      {product.price}
                    </p>
                  </div>

                  <Button
                    size="sm"
                    onClick={() => setSelectedProduct(product.name)}
                    className="w-full"
                  >
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    {merch.buyButtonLabel}
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
