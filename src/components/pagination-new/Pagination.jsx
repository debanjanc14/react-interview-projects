import React from "react";

const Pagination = ({ pageNo, setPageNo }) => {
  const prevThreeNoArr = Array.from(
    { length: 3 },
    (_, index) => pageNo - 1 - index
  )
    .filter((val) => val > 0)
    .reverse();
  // console.log(prevThreeNoArr);

  // Another method to get previous 3 no. of pages------------>
  // const getPreviousPages = (pageNo) => {
  //   const prevPages = [];
  //   for (let i = pageNo - 1; i > pageNo - 4 && i > 0; i--) {
  //     prevPages.push(i);
  //   }
  //   return prevPages;
  // };
  // const previousPagesArray = getPreviousPages(pageNo);
  // console.log(previousPagesArray);

  const nextFourNoArr = Array.from({ length: 4 }, (_, index) => pageNo + index);
  // console.log(nextFourNoArr);

  console.log([...prevThreeNoArr, ...nextFourNoArr]);
  const paginationArr = [...prevThreeNoArr, ...nextFourNoArr];

  const handleNext = () => {
    setPageNo(pageNo + 1);
  };

  const handlePrev = () => {
    setPageNo(pageNo - 1);
  };
  return (
    <div className="pagination-container">
      {pageNo > 1 ? (
        <div className="page-btn" onClick={handlePrev}>
          {"<"}
        </div>
      ) : (
        ""
      )}

      {paginationArr.map((value) => {
        return (
          <div
            onClick={() => setPageNo(value)}
            className={value === pageNo ? `page-btn active` : `page-btn`}
          >
            {value}
          </div>
        );
      })}

      <div className="page-btn" onClick={handleNext}>
        {">"}
      </div>
    </div>
  );
};

export default Pagination;
