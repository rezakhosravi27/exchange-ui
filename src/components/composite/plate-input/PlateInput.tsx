// components/PlateInputFields.tsx
import { useState } from 'react';
import type { Control } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';

const LETTER_OPTIONS = [
  'الف',
  'ب',
  'پ',
  'ت',
  'ث',
  'ج',
  'چ',
  'د',
  'س',
  'ص',
  'ط',
  'ع',
  'ق',
  'ک',
  'ل',
  'م',
  'ن',
  'و',
  'هـ',
  'ی',
];

interface PlateInputFieldsProps {
  control?: Control<any>;
}

function PlateInput({ control }: PlateInputFieldsProps) {
  const [local, setLocal] = useState({
    platePart1: '',
    plateLetter: '',
    platePart2: '',
    plateProvince: '',
  });

  const isControlled = !!control;

  const renderInput = (
    name: keyof typeof local,
    placeholder: string,
    maxLength: number,
    width: string,
  ) => {
    if (isControlled) {
      return (
        <FormField
          control={control}
          name={name}
          rules={{ required: `${placeholder} الزامی است` }}
          render={({ field, fieldState }) => (
            <FormItem>
              <FormControl>
                <Input
                  {...field}
                  placeholder={placeholder}
                  maxLength={maxLength}
                  className={`${width} text-center ${fieldState.error ? 'border-destructive' : ''}`}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      );
    } else {
      return (
        <Input
          placeholder={placeholder}
          maxLength={maxLength}
          className={`${width} text-center`}
          value={local[name]}
          onChange={(e) => setLocal({ ...local, [name]: e.target.value })}
        />
      );
    }
  };

  const renderSelect = (name: keyof typeof local) => {
    if (isControlled) {
      return (
        <FormField
          control={control}
          name={name}
          rules={{ required: 'حرف پلاک الزامی است' }}
          render={({ field, fieldState }) => (
            <FormItem>
              <FormControl>
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger
                    className={` text-center ${fieldState.error ? 'border-destructive' : ''}`}
                  >
                    <SelectValue placeholder="حرف" />
                  </SelectTrigger>
                  <SelectContent>
                    {LETTER_OPTIONS.map((letter) => (
                      <SelectItem key={letter} value={letter}>
                        {letter}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      );
    } else {
      return (
        <Select
          value={local.plateLetter}
          onValueChange={(val) => setLocal({ ...local, plateLetter: val })}
        >
          <SelectTrigger className=" text-center">
            <SelectValue placeholder="حرف" />
          </SelectTrigger>
          <SelectContent>
            {LETTER_OPTIONS.map((letter) => (
              <SelectItem key={letter} value={letter}>
                {letter}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      );
    }
  };

  const renderProvinceInput = () => {
    if (isControlled) {
      return (
        <FormField
          control={control}
          name="plateProvince"
          rules={{ required: 'کد استان الزامی است' }}
          render={({ field, fieldState }) => (
            <FormItem>
              <FormControl>
                <div className="flex items-center border border-input rounded-md overflow-hidden w-fit">
                  <Input
                    {...field}
                    placeholder="98"
                    maxLength={2}
                    className={`w-12 border-0 text-center focus-visible:ring-0 focus-visible:ring-offset-0 ${fieldState.error ? 'text-destructive' : ''}`}
                  />
                  <div className="px-2 text-sm bg-muted text-muted-foreground border-s border-border select-none">
                    ایران
                  </div>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      );
    } else {
      return (
        <div className="flex items-center border border-input rounded-md overflow-hidden w-fit">
          <div className="px-2 text-sm  text-muted-foreground  border-border select-none">
            ایران
          </div>
          <Input
            placeholder="98"
            maxLength={2}
            className="w-12 border-0 text-center  focus-visible:ring-0 focus-visible:ring-offset-0"
            value={local.plateProvince}
            onChange={(e) =>
              setLocal({ ...local, plateProvince: e.target.value })
            }
          />
        </div>
      );
    }
  };

  return (
    <div className="flex items-center gap-2">
      {renderProvinceInput()}
      {renderInput('platePart2', '345', 3, 'w-16')}
      {renderSelect('plateLetter')}
      {renderInput('platePart1', '12', 2, 'w-14')}
    </div>
  );
}

export default PlateInput;
