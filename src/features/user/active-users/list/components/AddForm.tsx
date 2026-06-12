import { Loader2Icon } from 'lucide-react';
import addUserViewModel from '../view-models/addUserViewModel';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { UserRole } from '@/shared/types/userRoles.type';
import { Button } from '@/components/ui/button';

type AddFormProps = {
  open: boolean;
  onDialogOpenChange: (open: boolean) => void;
};

const AddForm = ({ onDialogOpenChange, open }: AddFormProps) => {
  const { addUserForm, onUserAddSubmit, createUserMutation } = addUserViewModel(
    { onDialogOpenChange },
  );
  return (
    <Form {...addUserForm} key={open ? 'open' : 'closed'}>
      <form
        onSubmit={addUserForm.handleSubmit(onUserAddSubmit)}
        className="w-full flex gap-2 flex-col"
      >
        <div className="w-full grid grid-cols-2 gap-2">
          <FormField
            control={addUserForm.control}
            name="first_name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>First Name</FormLabel>
                <FormControl>
                  <Input placeholder="First Name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={addUserForm.control}
            name="last_name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Last Name</FormLabel>
                <FormControl>
                  <Input placeholder="Last Name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={addUserForm.control}
            name="username"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Username</FormLabel>
                <FormControl>
                  <Input placeholder="Username" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={addUserForm.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder="Email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={addUserForm.control}
            name="mobile_number"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Mobile Number</FormLabel>
                <FormControl>
                  <Input placeholder="Mobile Number" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={addUserForm.control}
            name="role"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Role</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value={UserRole.owner}>Owner</SelectItem>
                    <SelectItem value={UserRole.operator}>Operator</SelectItem>
                    <SelectItem value={UserRole.accountant}>
                      Accountant
                    </SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={addUserForm.control}
            name="national_code"
            render={({ field }) => (
              <FormItem>
                <FormLabel>National Code</FormLabel>
                <FormControl>
                  <Input placeholder="National Code" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={addUserForm.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input placeholder="Password" type="password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <Button type="submit" disabled={createUserMutation.isPending}>
          {createUserMutation.isPending && (
            <Loader2Icon className="animate-spin" />
          )}
          Create
        </Button>
      </form>
    </Form>
  );
};

export default AddForm;
