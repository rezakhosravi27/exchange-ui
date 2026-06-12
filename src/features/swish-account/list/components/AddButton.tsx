import { Button } from '@/components/ui/button';

type AddButtonProps = {
  onClick?: () => void;
};

const AddButton = ({ onClick }: AddButtonProps) => {
  return <Button onClick={onClick}>Add Swish Account</Button>;
};

export default AddButton;
