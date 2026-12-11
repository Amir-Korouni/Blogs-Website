"use client";

import { useRef, useState } from "react";
import { useSession } from "next-auth/react";
import { useQuery, useQueryClient } from "@tanstack/react-query";

import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/shared/ui/dropdown-menu";

import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/widgets/admin/sidebar";

import { usersControllerGetMyProfile } from "@/shared/api/generated";
import { getMediaAccessUrl } from "@/entities/media/lib/getMediaAccessUrl";

import { Camera } from "lucide-react";
import { useUpdateAvatar } from "@/features/media/update-media/api/useUpdateAvatar";
import { useUploadMedia } from "@/features/media/upload-media/api/useUploadMedia";

export function NavUser() {
  const { isMobile } = useSidebar();
  const { data: session } = useSession();

  const token = session?.user.accessToken;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const queryClient = useQueryClient();

  const { data: userInfo } = useQuery({
    queryKey: ["my-profile"],
    queryFn: () =>
      usersControllerGetMyProfile({
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    enabled: !!token,
  });

  const { mutateAsync: uploadMedia, isPending: isUploading } = useUploadMedia();

  const { mutateAsync: updateAvatar } = useUpdateAvatar();

  const handleAvatarUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];

    if (!file || !token) return;

    try {
      const response = await uploadMedia({
        file,
        token,
      });

      await updateAvatar({
        mediaId: response.data.id,
        token,
      });

      setAvatarPreview(URL.createObjectURL(file));

      await queryClient.invalidateQueries({
        queryKey: ["my-profile"],
      });
    } catch (error) {
      console.error("Avatar upload failed:", error);
    }

    event.target.value = "";
  };

  const avatarSrc =
    avatarPreview ??
    (userInfo?.avatarMedia
      ? getMediaAccessUrl(userInfo.avatarMedia.id)
      : undefined);

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton size="lg" className="aria-expanded:bg-muted" />
            }
          >
            <Avatar className="size-8 rounded-lg grayscale">
              <AvatarImage
                src={avatarSrc}
                alt={session?.user.name ?? "Admin"}
              />
              <AvatarFallback className="rounded-lg">CN</AvatarFallback>
            </Avatar>

            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-medium">{session?.user.name}</span>

              <span className="truncate text-xs text-foreground/70">
                {session?.user.email}
              </span>
            </div>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            side={isMobile ? "bottom" : "top"}
            align="end"
            className="w-52"
          >
            <DropdownMenuItem
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
            >
              <Camera className="mr-2 size-4" />
              {isUploading ? "Uploading..." : "Upload Profile Picture"}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleAvatarUpload}
        />
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
