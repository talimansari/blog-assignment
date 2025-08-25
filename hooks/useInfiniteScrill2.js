"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";

const useInfiniteScrill2 = (itemsData, pageSize = 10) => {
  const [items, setItems] = useState(itemsData);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const loadingRef = useRef(false);
  const loaderRef = useRef(null);

  const fetchMore = useCallback(() => {
    if (loadingRef.current || !hasMore) return;
    loaderRef.current = true;
    setPage(async (prevPage) => {
      const start = prevPage * pageSize;
      const end = start + pageSize;
      const nextItemRes = await fetch(
        `https://jsonplaceholder.typicode.com/todos?_limit=${end}`
      );
      const nextItemdata = await nextItemRes.json();
      console.log(nextItemdata,"INDIA")
      if (nextItemdata.length > 0) {
        setItems((prev)=> [...prev,...nextItemdata])
      }else{
        setHasMore(false);
        return prevPage + 1
      }
    });
      loadingRef.current = false;
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isInterSecting && hasMore && !loaderRef.current) {
        fetchMore();
      }
    });
    const node = loaderRef.current;
    if (node) observer.observe(node);
    return () => {
      if (node) observer.unobserve(node);
    };
  }, [hasMore, fetchMore]);
  return { items, hasMore, loaderRef, page, loadingRef };
};

export default useInfiniteScrill2;
