"use client";

import Image from "next/image";
import { Camera } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useSession } from "next-auth/react";

import { Button } from "@/shared/ui/button";
import { getMediaAccessUrl } from "@/entities/media/lib/getMediaAccessUrl";

import { useUpdateAvatar } from "../api/use-update-avatar";

import type { AvatarMedia } from "../model/avatar-upload.types";

type AvatarUploadProps = {
  avatarMedia: AvatarMedia | null;
};

export default function AvatarUpload({ avatarMedia }: AvatarUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const { data: session } = useSession();

  const { mutate: updateAvatar, isPending } = useUpdateAvatar();

  useEffect(() => {
    return () => {
      if (avatarPreview) {
        URL.revokeObjectURL(avatarPreview);
      }
    };
  }, [avatarPreview]);

  function handleAvatarChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    const accessToken = session?.user.accessToken;

    if (!accessToken) return;

    if (!file.type.startsWith("image/")) return;

    if (file.size > 5 * 1024 * 1024) return;

    updateAvatar(
      {
        file,
        token: accessToken,
      },
      {
        onSuccess: () => {
          setAvatarPreview(URL.createObjectURL(file));
        },
      },
    );

    event.target.value = "";
  }

  const avatarSrc =
    avatarPreview ??
    (avatarMedia ? getMediaAccessUrl(avatarMedia.id) : "/default-avatar.png");

  return (
    <div className="flex shrink-0 flex-col items-center gap-2">
      <div className="group relative">
        <Image
          src={avatarSrc}
          alt="Avatar"
          width={120}
          height={120}
          unoptimized
          className="h-24 w-24 rounded-full border-2 border-border object-cover sm:h-28 sm:w-28"
        />

        <Button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={isPending}
          aria-label="Change profile picture"
          className="absolute bottom-1 right-1 flex h-9 w-9 items-center justify-center rounded-full"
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
}
