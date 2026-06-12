import type DateObject from 'react-date-object';
import type {
  CalendarProps,
  DatePickerProps as DatePickerPropsComponent,
} from 'react-multi-date-picker';

type BaseDatePickerProps = CalendarProps & DatePickerPropsComponent;

export type DatePickerProps = BaseDatePickerProps & {
  placeholder?: string;
  displayFormat?: string;
  value?: DateObject | Date | string | null;
};
