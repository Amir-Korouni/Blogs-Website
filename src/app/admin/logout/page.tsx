import { Badge } from "@/shared/ui/badge";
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

const Logout = () => {
  return (
    <>
      <div className="w-full h-full flex flex-col mt-10 px-10 items-start gap-8">
        <h1 className="text-[clamp(1.8rem,4vw,3rem)]">Logout Page</h1>

        <div className="w-full ">
          <Badge className="w-[100px] text-left">Warning</Badge>
          <div className="w-full flex flex gap-2 justify-between items-center">
            <h2 className="w-[40%] text-[clamp(1rem,2vw,1.5rem)]">
              Are you shure about it? You want to logout and leave this session?
            </h2>
            <Dialog>
              <DialogTrigger
                render={
                  <Button variant="outline" className="w-[30%]">
                    Logout
                  </Button>
                }
              />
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
                  <Form action={logout} className="w-full">
                    <Button type="submit" className="float-right">
                      Logout
                    </Button>
                  </Form>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </>
  );
};

export default Logout;
