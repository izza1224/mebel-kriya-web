import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbProps {
  category: string;
  subcategory: string;
  productName: string;
}

export default function Breadcrumb({ category, subcategory, productName }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="flex mb-12">
      <ol className="flex items-center space-x-4">
        <li>
          <Link href="#" className="font-label-caps text-xs text-on-surface-variant uppercase tracking-widest hover:text-primary-stitch transition-colors">
            {category}
          </Link>
        </li>
        <li className="flex items-center">
          <ChevronRight className="w-3 h-3 text-outline mx-2" />
          <Link href="#" className="font-label-caps text-xs text-on-surface-variant uppercase tracking-widest hover:text-primary-stitch transition-colors">
            {subcategory}
          </Link>
        </li>
        <li className="flex items-center">
          <ChevronRight className="w-3 h-3 text-outline mx-2" />
          <span className="font-label-caps text-xs text-primary-stitch uppercase tracking-widest">
            {productName}
          </span>
        </li>
      </ol>
    </nav>
  );
}
