"use client";

import Script from "next/script";
import type { ReactNode } from "react";

interface SchemaProps {
  schema: Record<string, unknown>;
}

export function Organization({ schema }: SchemaProps) {
  return (
    <Script
      id="organization-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function WebSite({ schema }: SchemaProps) {
  return (
    <Script
      id="website-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbList({ schema }: SchemaProps) {
  return (
    <Script
      id="breadcrumb-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ContactPoint({ schema }: SchemaProps) {
  return (
    <Script
      id="contactpoint-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
