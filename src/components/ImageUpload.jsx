import React, { useRef } from 'react';

const ImageUploader = ({ onFileSelect, preview }) => {
  const fileInputRef = useRef(null);

  // Hàm này được gọi khi người dùng thực sự chọn một file
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      onFileSelect(file); // Gửi file đã chọn lên component cha (App.jsx)
    }
  };

  // Hàm này được gọi khi người dùng click vào khu vực upload
  const handleAreaClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="upload-area" onClick={handleAreaClick}>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/png, image/jpeg, image/webp"
        hidden
      />
      {preview ? (
        <img src={preview} alt="Xem trước ảnh" className="image-preview" />
      ) : (
        <p>Nhấp vào đây để chọn hoặc kéo thả ảnh vào</p>
      )}
    </div>
  );
};

export default ImageUploader;