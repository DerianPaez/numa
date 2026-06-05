import React from "react";
import { ProductCard } from "@/components/ui/ProductCard";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { products, Product } from "@/data/products";

type Props = {
  onSelectProduct: (product: Product) => void;
};

export const ProductCollection: React.FC<Props> = ({ onSelectProduct }) => {
  return (
    <Section id="products">
      <SectionHeader
        subtitle="Colección"
        title="Productos Espirituales"
        description="Cada pieza es preparada para alinear tus sentimientos, con intención y amor para diferentes propósitos energéticos."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => {
          const handleConsultClick = () => {
            const message = `Hola, me gustaría consultar sobre el producto: ${product.name}`;
            window.open(`https://wa.me/5215512345678?text=${encodeURIComponent(message)}`, "_blank");
          };

          return (
            <ProductCard
              key={product.id}
              name={product.name}
              image={product.image}
              description={product.description}
              price={product.price}
              category={product.category}
              onSelect={() => onSelectProduct(product)}
              onConsult={handleConsultClick}
            />
          );
        })}
      </div>
    </Section>
  );
};
