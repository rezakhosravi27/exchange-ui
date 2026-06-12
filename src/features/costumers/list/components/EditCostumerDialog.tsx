import { CalendarIcon, Loader2Icon } from 'lucide-react';
import type { UseFormReturn } from 'react-hook-form';
import type z from 'zod';
import type { costumerEditSchema } from '../schemas/costumerEdit.schema';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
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
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/shared/utils/classnames';

type EditCostumerDialogProps = {
  open?: boolean;
  handleModalOpen?: (open: boolean) => void;
  editCostumerForm: UseFormReturn<z.infer<typeof costumerEditSchema>>;
  onSubmit: (values: z.infer<typeof costumerEditSchema>) => void;
  isSubmitPending?: boolean;
};

function EditCostumerDialog({
  open,
  handleModalOpen,
  editCostumerForm,
  onSubmit,
  isSubmitPending,
}: EditCostumerDialogProps) {
  return (
    <Dialog open={open} onOpenChange={handleModalOpen}>
      <DialogContent className="sm:max-w-[500px] max-h-[650px]">
        <DialogHeader>
          <DialogTitle>Edit Costumer</DialogTitle>
        </DialogHeader>
        <DialogDescription>
          Make changes here. Click apply when you&apos;re done.
        </DialogDescription>
        <Form {...editCostumerForm} key={open ? 'open' : 'closed'}>
          <form
            onSubmit={editCostumerForm.handleSubmit(onSubmit)}
            className="w-full flex gap-2 flex-col"
          >
            <div className="w-full grid grid-cols-2 gap-2">
              <FormField
                control={editCostumerForm.control}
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
                control={editCostumerForm.control}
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
                control={editCostumerForm.control}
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
                control={editCostumerForm.control}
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
                control={editCostumerForm.control}
                name="birth_date"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Birth Date</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={'outline'}
                            className={cn(
                              'w-full pl-3 text-left font-normal',
                              !field.value && 'text-muted-foreground',
                            )}
                          >
                            {field.value
                              ? field.value.toLocaleDateString()
                              : 'Select date'}

                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) =>
                            date > new Date() || date < new Date('1900-01-01')
                          }
                          captionLayout="dropdown"
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={editCostumerForm.control}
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
            </div>

            <Button type="submit" disabled={isSubmitPending}>
              {isSubmitPending && <Loader2Icon className="animate-spin" />}
              Apply
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

export default EditCostumerDialog;
