"use client";

import { Button } from "@base-ui/react";
import { Camera } from "lucide-react";
import { useRef, useState } from "react";
import { useUploadMedia } from "../media/api/useUploadMedia";
import { useSession } from "next-auth/react";

const AvatarUpload = () => {
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const {data:session} = useSession()
  // Call the hook at component level
  const { mutateAsync: uploadMedia, isPending } = useUploadMedia();

  const handleAvatarChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // try {
    //   setAvatarPreview(URL.createObjectURL(file));

    //   await uploadMedia({ file })
    //   } catch (error) {
    //   console.error("Avatar upload failed:", error);
    // }
  };

  return (
    <div className="shrink-0 flex flex-col items-center gap-2">
      <div className="relative group">
        <img
          src={avatarPreview ?? "https://avatar.vercel.sh/shadcn1"}
          alt="Avatar"
          width={120}
          height={120}
          className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-2 border-border"
        />

        <Button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={isPending}
          aria-label="Change profile picture"
          className="absolute bottom-1 right-1 flex items-center justify-center w-9 h-9 rounded-full bg-primary text-primary-foreground border-4 border-background shadow-md hover:scale-110 transition-transform duration-200 cursor-pointer"
        >
          <Camera size={17} />
        </Button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleAvatarChange}
        />
      </div>

      <h3 className="text-sm text-muted-foreground">
        {isPending ? "Uploading..." : "Avatar"}
      </h3>
    </div>
  );
};

export default AvatarUpload;
