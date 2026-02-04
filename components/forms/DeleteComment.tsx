"use client";

import Image from "next/image";
import { deleteComment } from "@/lib/actions/thread.actions";
import { usePathname, useRouter } from "next/navigation";

interface Props {
  commentId: string;
}

export default function DeleteComment({ commentId }: Props) {
  const router = useRouter();
  const pathname = usePathname();

  const handleDelete = async () => {
    const confirmed = confirm("Delete this comment?");
    if (!confirmed) return;

    await deleteComment(commentId);
    router.refresh();
  };

  return (
    <button onClick={handleDelete}>
      <Image
        src="/assets/delete.svg"
        alt="delete"
        width={16}
        height={16}
      />
    </button>
  );
}
