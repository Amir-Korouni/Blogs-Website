import { Button } from "@/shared/ui/button";
import { logout } from "@/shared/lib/auth/auth";
import { Form } from "@base-ui/react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/dialog";

const AccountActions = () => {
  return (
    <div className="w-full h-[300px] px-5 m-auto mt-5 flex flex-col justify-center">
      <h2 className="text-[clamp(1.4rem,4vw,2.4rem)]">Account Actions</h2>
      <div className="w-full h-[50%] flex justify-between items-center">
        <h3 className="text-left text-[clamp(0.9rem,1.2vw,1.8rem)]">
          Sign out of your account
        </h3>
      </div>
      <div className="w-full h-[50%] flex justify-center">
        <Dialog>
          <DialogTrigger render={<Button variant="outline">Logout</Button>} />
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Logout</DialogTitle>
              <DialogDescription>
                Do you want to logout from your Profile?
              </DialogDescription>
            </DialogHeader>
            <div className="-mx-4  max-h-[50vh]  px-4">
              <p className="mb-4 leading-normal">
                We look forward to seeing you again.
              </p>
            </div>
            <DialogFooter>
              <Form action={logout}>
                <Button type="submit">Logout</Button>
              </Form>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default AccountActions;
