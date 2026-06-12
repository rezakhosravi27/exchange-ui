import { Fragment, useMemo } from 'react';
import { Link, useMatches } from '@tanstack/react-router';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

type BreadcrumbDescriptor = {
  label: string;
  href?: string | null;
  hideOnMobile?: boolean;
};

type BreadcrumbValue =
  | string
  | BreadcrumbDescriptor
  | Array<string | BreadcrumbDescriptor>
  | null
  | undefined;

type BreadcrumbConfig = {
  breadcrumb?:
    | BreadcrumbValue
    | ((match: any) => BreadcrumbValue | null | undefined);
  breadcrumbHref?: string | ((match: any) => string | null | undefined);
  hideFromBreadcrumb?: boolean;
};

type BreadcrumbEntry = {
  id: string;
  label: string;
  href?: string;
  hideOnMobile?: boolean;
};

function resolveConfigValue<T>(
  value: T | ((match: any) => T),
  match: any,
): T {
  if (typeof value === 'function') {
    return (value as (match: any) => T)(match);
  }

  return value;
}

function labelFromPath(path?: string) {
  if (!path) {
    return undefined;
  }

  const parts = path.split('?')[0]?.split('/').filter(Boolean);
  const segment = parts?.[parts.length - 1];

  if (!segment) {
    return undefined;
  }

  return segment
    .split('-')
    .filter(Boolean)
    .map((word) => word[0]?.toUpperCase() + word.slice(1))
    .join(' ');
}

export default function AppBreadcrumb() {
  const matches = useMatches();

  const items = useMemo(() => {
    return matches.reduce<Array<BreadcrumbEntry>>((acc, match) => {
      const config = match.staticData as BreadcrumbConfig | undefined;

      if (config?.hideFromBreadcrumb) {
        return acc;
      }

      const resolvedBreadcrumb = config?.breadcrumb
        ? resolveConfigValue(config.breadcrumb, match)
        : undefined;

      const descriptors = normalizeBreadcrumbDescriptors(
        resolvedBreadcrumb,
        match,
        config,
      );

      if (!descriptors.length) {
        const fallbackLabel = labelFromPath(match.pathname);
        if (!fallbackLabel) {
          return acc;
        }

        descriptors.push({
          label: fallbackLabel,
          href: normalizeHref(match.pathname),
        });
      }

      descriptors.forEach((descriptor, index) => {
        const href = normalizeHref(descriptor.href);
        acc.push({
          id: descriptors.length > 1 ? `${match.id}:${index}` : match.id,
          label: descriptor.label,
          href,
          hideOnMobile: descriptor.hideOnMobile,
        });
      });

      return acc;
    }, []);
  }, [matches]);

  if (!items.length) {
    return null;
  }

  const lastIndex = items.length - 1;

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {items.map((item, index) => {
          const shouldHide =
            item.hideOnMobile ?? (index === 0 && items.length > 1);
          const itemClassName = shouldHide ? 'hidden md:block' : undefined;

          return (
            <Fragment key={item.id}>
              <BreadcrumbItem className={itemClassName}>
                {index === lastIndex || !item.href ? (
                  <BreadcrumbPage>{item.label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link to={item.href}>{item.label}</Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {index !== lastIndex ? (
                <BreadcrumbSeparator className={itemClassName} />
              ) : null}
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}

function normalizeBreadcrumbDescriptors(
  value: BreadcrumbValue | undefined,
  match: any,
  config: BreadcrumbConfig | undefined,
): Array<BreadcrumbDescriptor> {
  if (value == null) {
    return [];
  }

  if (Array.isArray(value)) {
    return value
      .map((entry) => normalizeDescriptor(entry))
      .filter((descriptor): descriptor is BreadcrumbDescriptor =>
        Boolean(descriptor?.label),
      );
  }

  if (typeof value === 'string') {
    const href = config?.breadcrumbHref
      ? normalizeHref(resolveConfigValue(config.breadcrumbHref, match))
      : normalizeHref(match.pathname);

    return [
      {
        label: value,
        href,
      },
    ];
  }

  const descriptor = normalizeDescriptor(value);
  if (!descriptor) {
    return [];
  }

  if (
    descriptor.href === undefined &&
    config?.breadcrumbHref !== undefined
  ) {
    descriptor.href = normalizeHref(
      resolveConfigValue(config.breadcrumbHref, match),
    );
  }

  if (descriptor.href === undefined) {
    descriptor.href = normalizeHref(match.pathname);
  }

  return [descriptor];
}

function normalizeDescriptor(
  value: string | BreadcrumbDescriptor,
): BreadcrumbDescriptor | null {
  if (typeof value === 'string') {
    return { label: value };
  }

  if (!value?.label) {
    return null;
  }

  return { ...value };
}

function normalizeHref(href?: string | null) {
  if (href === null) {
    return undefined;
  }

  if (!href) {
    return undefined;
  }

  return href;
}
