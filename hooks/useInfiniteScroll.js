import { getPosts } from "@/lib/axiosInterceptor";
import { useState, useEffect, useRef, useCallback } from "react";

export function useInfiniteScroll(allItems, pageSize = 10) {
  const [items, setItems] = useState(() => allItems.slice(0, pageSize));
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(allItems.length > pageSize);
  const loadingRef = useRef(false);
  const loaderRef = useRef(null);

  const fetchMore = useCallback(async () => {
    if (loadingRef.current || !hasMore) return;
    loadingRef.current = true;

    // API call
    // await getPosts();

    setPage((prevPage) => {
      const start = prevPage * pageSize;
      const end = start + pageSize;
      //   if we use APi data then don'nt need slice
      const nextItems = allItems.slice(start, end);

      if (nextItems.length > 0) {
        setItems((prev) => {
          // remove dublicate key but we are using data from Api then we remove some because it should be create TBT
          const newItems = nextItems.filter(
            (item) => !prev.some((p) => p.id === item.id)
          );
          return [...prev, ...newItems];
        });
        return prevPage + 1;
      } else {
        setHasMore(false);
        return prevPage;
      }
    });

    loadingRef.current = false;
  }, [allItems, pageSize, hasMore]);

  // IntersectionObserver stable
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasMore && !loadingRef.current) {
        fetchMore();
      }
    });
    const node = loaderRef.current;
    if (node) observer.observe(node);

    return () => {
      if (node) observer.unobserve(node);
    };
  }, [hasMore, fetchMore]);

  return { items, hasMore, loaderRef };
}
