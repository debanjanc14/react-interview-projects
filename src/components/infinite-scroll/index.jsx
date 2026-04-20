import React, { useCallback, useEffect, useRef, useState } from "react";
import { PulseLoader } from "react-spinners";
import "./style.css";

const InfiniteScroll = () => {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(2);
  const [loading, setLoading] = useState(false);

  const loaderRef = useRef();

  const getData = async (page) => {
    try {
      const response = await fetch(
        `https://picsum.photos/v2/list?page=${page}&limit=10`
      );
      if (!response.ok) throw new Error("Failed to fetch data");
      return await response.json();
    } catch (err) {
      console.error("Error fetching data:", err);
      return [];
    }
  };

  const loadMore = useCallback(async () => {
    if (loading) return;
    setLoading(true);
    const newData = await getData(page);
    setData((prevData) => [...prevData, ...newData]);
    setPage((prevPage) => prevPage + 1);
    setLoading(false);
  }, [page, loading]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (loading) return;
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      { threshold: 0.1 }
    );

    const currentLoader = loaderRef.current;
    if (currentLoader) observer.observe(currentLoader);

    return () => {
      if (currentLoader) observer.unobserve(currentLoader);
    };
  }, [loadMore, loading]);

  useEffect(() => {
    const initializeData = async () => {
      const initialData = await getData(1);
      setData(initialData);
    };
    initializeData();
  }, []);

  return (
    <>
      <div className="images">
        {data.map((item, index) => (
          <div key={index}>
            <img src={item.download_url} alt={`Image ${index}`} />
          </div>
        ))}
      </div>
      <div style={{ textAlign: "center" }} ref={loaderRef}>
        {loading && (
          <PulseLoader
            loading={true}
            color="blue"
            size={5}
            cssOverride={{ margin: 33 }}
          />
        )}
      </div>
    </>
  );
};

export default InfiniteScroll;
