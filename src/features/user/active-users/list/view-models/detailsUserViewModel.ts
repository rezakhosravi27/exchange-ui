import { useGetUser } from '../services/getUser';

type DetailsUserViewModelProps = {
  id?: number;
  open?: boolean;
};

export const detailsUserViewModel = ({
  id,
  open,
}: DetailsUserViewModelProps) => {
  const userResponse = useGetUser({ id, open });

  return { userResponse };
};
