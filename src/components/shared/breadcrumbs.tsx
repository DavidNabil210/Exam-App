import Link from "next/link";
import { Fragment } from "react";

export type BreadcrumbItem = {
  label: string;
  href?: string; 
};

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="bg-white px-4 py-3 font-mono text-sm">
      <ol className="flex flex-wrap items-center gap-2 text-gray-400">
        {items.map((item, index) => (
          <Fragment key={item.label}>
            {index > 0 && <li aria-hidden>/</li>}
            <li>
              {item.href ? (
                <Link href={item.href} className="hover:text-gray-600">
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className="text-blue-600">
                  {item.label}
                </span>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}