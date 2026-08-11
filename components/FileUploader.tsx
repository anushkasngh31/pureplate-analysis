
import React, { useRef } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';

interface FileUploaderProps {
  onFileSelected: (base64: string) => void;
  onCancel: () => void;
}

const FileUploader: React.FC<FileUploaderProps> = ({ onFileSelected, onCancel }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onFileSelected(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="animate-in fade-in zoom-in duration-300">
      <div className="bg-white rounded-3xl p-8 border-2 border-dashed border-slate-200 text-center space-y-6">
        <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto">
          <ImageIcon className="w-8 h-8 text-green-600" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-bold">Choose a label photo</h3>
          <p className="text-slate-500 text-sm">Pick a clear photo from your gallery</p>
        </div>
        <input 
          type="file" 
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="bg-green-600 text-white w-full py-4 rounded-2xl font-bold shadow-lg hover:bg-green-700 transition-all flex items-center justify-center gap-2"
        >
          <Upload className="w-5 h-5" /> Select Image
        </button>
        <button 
          onClick={onCancel}
          className="text-slate-400 text-sm font-medium hover:text-slate-600"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default FileUploader;
