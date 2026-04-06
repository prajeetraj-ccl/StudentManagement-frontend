import "../Pagination.css";
const Pagination = ({ page, setPage, data }) => {
  const handlePrev = () => {
    if (page === 1) return;
    setPage(page - 1);
  };

  const handleNext = () => {
    if (!data || data.length < 7) return;
    setPage(page + 1);
  };

  return (
 <div className="pagination">
  <button
    className="page-btn"
    onClick={handlePrev}
    disabled={page === 1}
  >
    Prev
  </button>

  <span className="page-text">Page {page}</span>

  <button
    className="page-btn"
    onClick={handleNext}
    disabled={!data || data.length < 7}
  >
    Next
  </button>
</div>
  );
};

export default Pagination;