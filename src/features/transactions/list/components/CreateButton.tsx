import { Button } from '@/components/ui/button';

type CreateButtonProps = {
  onClick?: () => void;
};

const CreateButton = ({ onClick }: CreateButtonProps) => {
  return <Button onClick={onClick}>Add Transaction</Button>;
};

export default CreateButton;
