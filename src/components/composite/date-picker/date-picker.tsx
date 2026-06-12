import DatePickerComponent from 'react-multi-date-picker';
import persian from 'react-date-object/calendars/persian';
import persian_fa from 'react-date-object/locales/persian_fa';
import Toolbar from 'react-multi-date-picker/plugins/toolbar';

import type { DatePickerProps } from './date-picker.types';
import { Input } from '@/components/ui/input';
import { cn } from '@/shared/utils/classnames';

const DEFAULT_FORMAT = 'YYYY/MM/DD';

const getFormattedValue = (
  value: DatePickerProps['value'],
  displayFormat: string,
) => {
  if (!value) {
    return '';
  }

  if (typeof value === 'string') {
    return value;
  }

  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) {
      return '';
    }
    return value.toISOString().slice(0, 10);
  }

  const anyValue = value as {
    format?: (pattern: string) => string;
    toDate?: () => Date;
  };

  if (typeof anyValue.format === 'function') {
    return anyValue.format(displayFormat);
  }

  if (typeof anyValue.toDate === 'function') {
    const date = anyValue.toDate();
    if (!date || Number.isNaN(date.getTime())) {
      return '';
    }
    return date.toISOString().slice(0, 10);
  }

  return '';
};

const DatePicker = ({
  placeholder,
  displayFormat = DEFAULT_FORMAT,
  value,
  plugins,
  render,
  containerClassName,
  calendar = persian,
  locale = persian_fa,
  ...rest
}: DatePickerProps) => {
  const inputValue = getFormattedValue(value, displayFormat);

  return (
    <DatePickerComponent
      {...rest}
      value={value ?? null}
      calendar={calendar}
      locale={locale}
      plugins={[...(plugins ?? []), <Toolbar position="bottom" key="toolbar" />]}
      render={
        render ?? ((_, openCalendar) => (
          <Input
            readOnly
            onFocus={openCalendar}
            value={inputValue}
            placeholder={placeholder ?? 'Select date'}
            className="cursor-pointer"
          />
        ))
      }
      containerClassName={cn('relative z-[60] w-full', containerClassName)}
    />
  );
};

export default DatePicker;
