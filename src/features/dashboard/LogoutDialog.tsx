import { logout } from "@/shared/lib/auth/auth";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/dialog";
import { Form } from "@base-ui/react";

const LogoutDialog = () => {
  return (
    <Dialog>
      <DialogTrigger
        render={<Button variant="outline">Logout</Button>}
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Logout</DialogTitle>
          <DialogDescription>
             Do you want to logout from your Profile?
          </DialogDescription>
        </DialogHeader>
        <div className="-mx-4  max-h-[50vh]  px-4">
          
            <p  className="mb-4 leading-normal">
             We look forward to seeing you again.
            </p>
          
        </div>
        <DialogFooter>
          <DialogClose
            render={
              <Form action={logout}>
                <Button type="submit">Logout</Button>
              </Form>
            }
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default LogoutDialog;
