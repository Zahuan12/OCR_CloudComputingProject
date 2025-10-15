import React from 'react';

const ResultDisplay = ({ ocrResult, error }) => {
  return (
    <>
      {error && <p className="error-message">{error}</p>}
      <div className="result-area">
        <h2>Kết quả nhận dạng:</h2>
        <pre>{ocrResult || 'Nội dung văn bản sẽ được hiển thị ở đây...'}</pre>
      </div>
    </>
  );
};

export default ResultDisplay;