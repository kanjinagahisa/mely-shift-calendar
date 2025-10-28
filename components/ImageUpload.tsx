'use client';

import { useState } from 'react';

interface ImageUploadProps {
  onProcess: (imageData: string, fileName: string) => void;
}

export default function ImageUpload({ onProcess }: ImageUploadProps) {
  const [dragActive, setDragActive] = useState(false);

  const handleFile = async (file: File) => {
    const fileName = file.name;
    let imageFile = file;

    // Handle HEIC conversion
    if (fileName.toLowerCase().endsWith('.heic')) {
      alert('HEIC形式は現在サポートされていません。JPEGまたはPNG形式をご利用ください。');
      return;
    }

    // Validate file type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/heic'];
    if (!validTypes.includes(imageFile.type) && !fileName.toLowerCase().endsWith('.heic')) {
      alert('対応形式：JPEG、PNG、HEIC');
      return;
    }

    // Read file
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (result) {
        onProcess(result, fileName);
      }
    };
    reader.readAsDataURL(imageFile);
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setDragActive(false);
    
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  return (
    <div>
      <input
        type="file"
        accept=".jpg,.jpeg,.png,.heic"
        onChange={handleChange}
        className="hidden"
        id="image-upload"
      />
      
      <label
        htmlFor="image-upload"
        onDragEnter={(e) => { e.preventDefault(); setDragActive(true); }}
        onDragLeave={(e) => { e.preventDefault(); setDragActive(false); }}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        className={`
          block w-full border-4 border-dashed rounded-lg p-12 text-center cursor-pointer
          transition-all
          ${dragActive ? 'border-primary bg-primary bg-opacity-10' : 'border-gray-300 hover:border-primary hover:bg-gray-50'}
        `}
      >
        <div className="text-6xl mb-4">🐑</div>
        <p className="text-xl font-bold text-gray-700 mb-2">
          シフト表の画像を選んでください
        </p>
        <p className="text-gray-500">
          対応形式：JPEG / PNG / HEIC
        </p>
      </label>
    </div>
  );
}

