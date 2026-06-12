// components/MultipleSelector.tsx

import * as React from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { cn } from '@/shared/utils/classnames';
import { Button } from '@/components/ui/button';
import { Command, CommandGroup, CommandItem } from '@/components/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

type Option = {
  label: string;
  value: string;
};

interface MultipleSelectorProps {
  options: Array<Option>;
  selected: Array<Option>;
  onChange: (selected: Array<Option>) => void;
  placeholder?: string;
}

export function MultipleSelector({
  options,
  selected,
  onChange,
  placeholder = 'Select...',
}: MultipleSelectorProps) {
  const [open, setOpen] = React.useState(false);

  function toggleOption(option: Option) {
    const alreadySelected = selected.some(
      (item) => item.value === option.value,
    );
    if (alreadySelected) {
      onChange(selected.filter((item) => item.value !== option.value));
    } else {
      onChange([...selected, option]);
    }
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          className={cn('w-full justify-between')}
        >
          {selected.length > 0
            ? selected.map((s) => s.label).join(', ')
            : placeholder}
          <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandGroup>
            {options.map((option) => {
              const isSelected = selected.some(
                (item) => item.value === option.value,
              );
              return (
                <CommandItem
                  key={option.value}
                  onSelect={() => toggleOption(option)}
                  className="cursor-pointer"
                >
                  <div
                    className={cn(
                      'mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary',
                      isSelected
                        ? 'bg-primary text-primary-foreground'
                        : 'opacity-50',
                    )}
                  >
                    {isSelected && <Check className="h-4 w-4" />}
                  </div>
                  {option.label}
                </CommandItem>
              );
            })}
          </CommandGroup>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
