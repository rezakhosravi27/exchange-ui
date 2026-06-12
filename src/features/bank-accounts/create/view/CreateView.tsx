import useCreateViewModel from '../view-models/useCreateViewModel';
import CreateForm from '../components/CreateForm';

const CreateView = () => {
  const { createForm, onSubmit, onCancel, mutation } = useCreateViewModel();

  return (
    <CreateForm
      createForm={createForm}
      onSubmit={onSubmit}
      onCancel={onCancel}
      loading={mutation.isPending}
      errorMessage={(mutation.error as any)?.message}
    />
  );
};

export default CreateView;

