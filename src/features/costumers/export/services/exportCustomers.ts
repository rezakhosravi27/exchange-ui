import { useMutation } from '@tanstack/react-query';

import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints';
import { apiClient } from '@/shared/services/apiClient';

const extractExportLink = (payload: unknown): string | undefined => {
  if (!payload) {
    return undefined;
  }

  if (typeof payload === 'string') {
    return payload;
  }

  if (typeof payload === 'object') {
    if ('url' in payload && typeof (payload as Record<string, unknown>).url === 'string') {
      return (payload as Record<string, unknown>).url as string;
    }

    if ('link' in payload && typeof (payload as Record<string, unknown>).link === 'string') {
      return (payload as Record<string, unknown>).link as string;
    }

    if ('data' in payload) {
      return extractExportLink((payload as Record<string, unknown>).data);
    }
  }

  return undefined;
};

type ExportCustomersParams = Record<string, string | undefined>;

const sanitizeParams = (
  params: ExportCustomersParams,
): Record<string, string> => {
  return Object.entries(params).reduce<Record<string, string>>(
    (acc, [key, value]) => {
      if (value && value.trim() !== '') {
        acc[key] = value;
      }
      return acc;
    },
    {},
  );
};

const getFilenameFromHeaders = (
  headers: Record<string, unknown>,
  fallback: string,
) => {
  const contentDisposition = headers['content-disposition'];

  if (typeof contentDisposition === 'string') {
    const match = contentDisposition
      .split(';')
      .map((part) => part.trim())
      .find((part) => part.toLowerCase().startsWith('filename='));

    if (match) {
      const [, value] = match.split('=');
      if (value) {
        return value.replace(/^["']|["']$/g, '');
      }
    }
  }

  return fallback;
};

export type ExportCustomersResult =
  | {
      type: 'blob';
      blob: Blob;
      filename: string;
    }
  | {
      type: 'link';
      url: string;
    };

const exportCustomersRequest = async (
  params: ExportCustomersParams,
): Promise<ExportCustomersResult> => {
  const sanitizedParams = sanitizeParams(params);
  const response = await apiClient.get(API_ENDPOINTS.CUSTOMERS_EXPORT_LINK, {
    params: sanitizedParams,
    responseType: 'blob',
  });

  const contentType = String(response.headers['content-type'] ?? '');

  if (contentType.includes('application/json')) {
    const text = await response.data.text();

    try {
      const parsed = JSON.parse(text);
      const link = extractExportLink(parsed);

      if (!link) {
        throw new Error('Export link not found in server response.');
      }

      return {
        type: 'link',
        url: link,
      };
    } catch (error) {
      throw new Error('Unexpected export response format.');
    }
  }

  const blob = response.data as Blob;
  const filename = getFilenameFromHeaders(
    response.headers,
    `customers-export-${Date.now()}.xlsx`,
  );

  return {
    type: 'blob',
    blob,
    filename,
  };
};

export const useExportCustomers = () => {
  return useMutation({
    mutationFn: exportCustomersRequest,
  });
};
