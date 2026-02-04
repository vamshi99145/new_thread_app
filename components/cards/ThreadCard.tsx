//D:\vamshi krishna\Projects\threads_app\threads_app-master\components\cards\ThreadCard.tsx
import Image from "next/image";
import Link from "next/link";
import DeleteThread from "../forms/DeleteThread";
import { formatDateString } from "@/lib/utils";
import LikeButton from "../shared/LikeButton";
import DeleteComment from "../forms/DeleteComment";

interface Props {
  id: string;
  currentUserId: string;
  parentId: string | null;
  content: string;
  author: {
    name: string;
    image: string;
    id: string;
  };
  community: {
    id: string;
    name: string;
    image: string;
  } | null;
  createdAt: string;
  comments: any[];
  likes: string[];
  isComment?: boolean;
  path: string;
}

function ThreadCard({
  id,
  currentUserId,
  parentId,
  content,
  author,
  community,
  createdAt,
  comments = [],
  likes = [],
  isComment,
  path,
}: Props) {

  // ⚠️ Safety check: Don't render link if author.id is missing
  const authorProfileUrl = author.id ? `/profile/${author.id}` : "#";
  const hasValidAuthor = author.id && author.id !== "undefined";

  return (
    <article
      className={`group relative flex w-full flex-col rounded-2xl transition-all duration-300 hover:shadow-xl ${
        isComment 
          ? "px-0 xs:px-7 hover:bg-dark-3/30" 
          : "bg-gradient-to-br from-dark-2 via-dark-1 to-dark-2 p-7 border border-dark-4/30 hover:border-dark-4/60 hover:shadow-2xl hover:shadow-primary-500/5"
      }`}
    >
      {/* Subtle gradient overlay */}
      {!isComment && (
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      )}

      <div className="relative flex items-start justify-between">
        <div className="flex w-full flex-1 flex-row gap-4">
          {/* Avatar Section */}
          <div className="flex flex-col items-center">
            {hasValidAuthor ? (
              <Link href={authorProfileUrl} className="relative group/avatar">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-purple-500 rounded-full blur-sm opacity-0 group-hover/avatar:opacity-100 transition-opacity duration-300" />
                
                <div className="relative h-11 w-11 rounded-full bg-gradient-to-br from-primary-500/20 to-purple-500/20 p-[2px] transition-transform duration-300 group-hover/avatar:scale-110">
                  <div className="w-full h-full rounded-full overflow-hidden bg-dark-2">
                    <Image
                      src={author.image}
                      alt="user"
                      fill
                      className="rounded-full object-cover"
                    />
                  </div>
                </div>
              </Link>
            ) : (
              <div className="relative">
                <div className="relative h-11 w-11 rounded-full bg-gradient-to-br from-primary-500/20 to-purple-500/20 p-[2px]">
                  <div className="w-full h-full rounded-full overflow-hidden bg-dark-2">
                    <Image
                      src={author.image}
                      alt="user"
                      fill
                      className="rounded-full object-cover"
                    />
                  </div>
                </div>
                {/* Debug indicator */}
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full" title="Missing author ID" />
              </div>
            )}

            <div className="thread-card_bar relative">
              <div className="absolute inset-0 bg-gradient-to-b from-dark-4 to-transparent opacity-50" />
            </div>
          </div>

          {/* Content Section */}
          <div className="flex w-full flex-col">
            {hasValidAuthor ? (
              <Link 
                href={authorProfileUrl} 
                className="w-fit group/name"
              >
                <h4 className="text-base-semibold text-light-1 group-hover/name:text-primary-500 transition-colors duration-200">
                  {author.name}
                </h4>
              </Link>
            ) : (
              <div className="w-fit">
                <h4 className="text-base-semibold text-light-1">
                  {author.name}
                  <span className="ml-2 text-xs text-red-400">(No ID)</span>
                </h4>
              </div>
            )}

            <p className="mt-2 text-small-regular text-light-2 leading-relaxed">
              {content}
            </p>

            {/* Actions Section */}
            <div className={`${isComment && "mb-10"} mt-5 flex flex-col gap-3`}>
              <div className="flex items-center gap-2">
               
                <LikeButton
                  threadId={id}
                  isLiked={likes.includes(currentUserId)}
                  likeCount={likes.length}
                  path={path}
                  isComment={isComment}
                />

                <Link 
                  href={`/thread/${id}`} 
                  className="group/comment relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl hover:bg-dark-3/50 transition-all duration-300 active:scale-95"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-500/0 to-purple-500/0 group-hover/comment:from-primary-500/10 group-hover/comment:to-purple-500/10 rounded-xl transition-all duration-300" />
                  
                  <div className="relative">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="group-hover/comment:scale-110 group-hover/comment:rotate-12 transition-all duration-200"
                    >
                      <path
                        d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-gray-1 group-hover/comment:text-primary-500 transition-colors duration-200"
                      />
                    </svg>
                  </div>

                  {comments.length > 0 && (
                    <span className="relative z-10 text-sm font-semibold text-gray-1 group-hover/comment:text-primary-500 transition-colors">
                      {comments.length}
                    </span>
                  )}
                </Link>
              </div>

              {isComment && comments.length > 0 && (
                <Link href={`/thread/${id}`}>
                  <p className="text-subtle-medium text-gray-1 hover:text-primary-500 transition-colors w-fit">
                    {comments.length} repl
                    {comments.length > 1 ? "ies" : "y"}
                  </p>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Delete Button */}
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {isComment ? (
            <DeleteComment commentId={id} />
          ) : (
            <DeleteThread
              threadId={id}
              currentUserId={currentUserId}
              authorId={author.id}
              parentId={parentId}
              isComment={isComment}
            />
          )}
        </div>
      </div>

      {/* Community Footer */}
      {!isComment && community && (
        <Link
          href={`/communities/${community.id}`}
          className="group/footer relative mt-5 flex items-center gap-2 w-fit px-3 py-1.5 rounded-lg hover:bg-dark-3/50 transition-all duration-200"
        >
          <div className="flex items-center gap-2">
            <span className="text-subtle-medium text-gray-1 group-hover/footer:text-light-2 transition-colors">
              {formatDateString(createdAt)}
            </span>
            
            <span className="text-gray-1">•</span>
            
            <div className="flex items-center gap-1.5">
              <div className="relative w-4 h-4 rounded-full overflow-hidden ring-1 ring-dark-4 group-hover/footer:ring-primary-500 transition-all">
                <Image
                  src={community.image}
                  alt={community.name}
                  fill
                  className="object-cover"
                />
              </div>
              <span className="text-subtle-medium text-gray-1 group-hover/footer:text-primary-500 transition-colors font-medium">
                {community.name}
              </span>
            </div>
          </div>
        </Link>
      )}
    </article>
  );
}

export default ThreadCard;