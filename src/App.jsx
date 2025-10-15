import { useState } from 'react';
import axios from 'axios';
import './App.css';

import Header from './components/Header';
import ImageUploader from './components/ImageUpload';
import ResultDisplay from './components/ResultDisplay';

function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [ocrResult, setOcrResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Hàm này được truyền xuống ImageUploader để nhận file từ nó
  const handleFileSelected = (file) => {
    setSelectedFile(file);
    setError('');

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // Logic gọi API vẫn nằm ở component cha
  const handleUpload = async () => {
    if (!selectedFile) {
      setError('Vui lòng chọn một file ảnh trước khi trích xuất.');
      return;
    }

    setIsLoading(true);
    setOcrResult('');
    setError('');

    const formData = new FormData();
    formData.append('imageFile', selectedFile);

    try {
      const response = await axios.post('http://localhost:3001/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setOcrResult(response.data.text || 'Không có văn bản nào được tìm thấy.');
    } catch (err) {
      setError('Đã xảy ra lỗi khi kết nối tới server. Vui lòng thử lại.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container">
      <Header />
      <main>
        <ImageUploader onFileSelect={handleFileSelected} preview={preview} />

        <div className="actions">
          <button onClick={handleUpload} disabled={isLoading || !selectedFile}>
            {isLoading ? 'Đang xử lý...' : 'Trích xuất văn bản'}
          </button>
        </div>

        <ResultDisplay ocrResult={ocrResult} error={error} />
      </main>
    </div>
  );
}

export default App;