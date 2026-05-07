import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

type Props = {
  value: string;
  setValue: (value: string) => void;
  placeholder?: string;
};

const SearchInput = ({ value, setValue, placeholder = 'Search...' }: Props) => {
  return (
    <div className="w-80 relative max-w-sm">
      <Input
        type="text"
        value={value}
        className="pr-10"
        placeholder={placeholder}
        onChange={(e) => setValue(e.target.value)}
      />
      <Search className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
    </div>
  );
};

export default SearchInput;
