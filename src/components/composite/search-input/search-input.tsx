import { Search } from 'lucide-react';
import { useState } from 'react';
import type { SearchInputProps } from './search-input.types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const SearchInput = ({
  buttonText = 'جستجو',
  onSearch,
  placeholder = 'جستجوی کاربران',
}: SearchInputProps) => {
  const [searchValue, setSearchValue] = useState<string>('');

  const handleClickSearch = () => {
    onSearch?.(searchValue);
  };

  return (
    <div className="w-full flex items-center gap-2">
      <div className="relative flex-1">
        <Input
          onChange={(e) => setSearchValue(e.target.value)}
          placeholder={placeholder}
          className="pr-8 w-full"
        />
        <Search className="absolute right-2 top-2.5 h-4 w-4 text-muted-foreground" />
      </div>
      <Button onClick={handleClickSearch}>{buttonText}</Button>
    </div>
  );
};

export default SearchInput;
