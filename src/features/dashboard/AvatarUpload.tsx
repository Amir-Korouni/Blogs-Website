"use client";
import { Button } from "@base-ui/react";
import { Camera } from "lucide-react";
import { useRef, useState } from "react";

const AvatarUpload = () => {
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be smaller than 5 MB.");
      return;
    }

    setAvatarPreview(URL.createObjectURL(file));
  };
  return (
    <>
      <div className="shrink-0 flex flex-col items-center gap-2">
        <div className="relative group">
          {/* Avatar */}
          <img
            src={avatarPreview ?? "https://avatar.vercel.sh/shadcn1"}
            alt="Avatar"
            width={120}
            height={120}
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-2 border-border"
          />

          {/* Camera Button */}
          <Button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            aria-label="Change profile picture"
            className="
                    absolute bottom-1 right-1
                    flex items-center justify-center
                    w-9 h-9
                    rounded-full
                    bg-primary text-primary-foreground
                    border-4 border-background
                    shadow-md
                    hover:scale-110
                    transition-transform duration-200
                    cursor-pointer
                    "
          >
            <Camera size={17} />
          </Button>

          {/* Hidden File Input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleAvatarChange}
          />
        </div>

        <h3 className="text-sm text-muted-foreground">Avatar</h3>
      </div>
    </>
  );
};

export default AvatarUpload;
