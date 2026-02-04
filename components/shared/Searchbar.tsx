// "use client";

// import Image from "next/image";
// import { useRouter } from "next/navigation";
// import { useEffect, useState } from "react";

// import { Input } from "../ui/input";

// interface Props {
//   routeType: string;
// }

// function Searchbar({ routeType }: Props) {
//   const router = useRouter();
//   const [search, setSearch] = useState("");

//    console.log("search, ", search)
//   useEffect(() => {
//     const delayDebounceFn = setTimeout(() => {
//       if (search.trim().length > 0) {
//         router.push(`/${routeType}?q=${search}`);
//       } else {
//         router.push(`/${routeType}`);
//       }
//     }, 300);

//     return () => clearTimeout(delayDebounceFn);
//   }, [search, routeType]);

//   return (
//     <div className='searchbar'>
//       <Image
//         src='/assets/search-gray.svg'
//         alt='search'
//         width={24}
//         height={24}
//         className='object-contain'
//       />
//       <Input
//         id='text'
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         placeholder={routeType === "search" ? "Search creators" : "Search communities"}
//         className='no-focus searchbar_input'
//       />
//     </div>
//   );
// }

// export default Searchbar;








"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { Input } from "../ui/input";

interface Props {
  routeType: string;
}

function Searchbar({ routeType }: Props) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    const timeout = setTimeout(() => {
      startTransition(() => {
        if (search.trim()) {
          router.replace(
            `/${routeType}?q=${encodeURIComponent(search.trim())}`
          );
        } else {
          router.replace(`/${routeType}`);
        }
      });
    }, 300);

    return () => clearTimeout(timeout);
  }, [search, routeType, router]);

  return (
    <div className="searchbar">
      <Image
        src="/assets/search-gray.svg"
        alt="search"
        width={24}
        height={24}
        className="object-contain"
      />

      <Input
        id="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={
          routeType === "search"
            ? "Search creators"
            : "Search communities"
        }
        className="no-focus searchbar_input"
      />
    </div>
  );
}

export default Searchbar;
