'use client';

import { useState, DragEvent, ChangeEvent } from 'react';
import { Upload, X } from 'lucide-react';
import Image from 'next/image';

type UploadedFile = {
    id: string;
    src: string;
};

export default function PhotoUploadUI() {
    const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
    const [isDragging, setIsDragging] = useState(false);

    const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
        const files = Array.from(e.dataTransfer.files);
        addFiles(files);
    };

    const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        addFiles(files);
    };

    const addFiles = (files: File[]) => {
        files.forEach((file) => {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    setUploadedFiles((prev) => [
                        ...prev,
                        {
                            id: `${Date.now()}-${Math.random()}`,
                            src: event.target?.result as string,
                        },
                    ]);
                };
                reader.readAsDataURL(file);
            }
        });
    };

    const removeFile = (id: string) => {
        setUploadedFiles((prev) => prev.filter((file) => file.id !== id));
    };

    return (

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column - Upload Area */}
            <div>
                <p className="text-lg font-redhatMedium text-secondarytext tracking-wide">
                    Want to share a photo? <span className="text-secondary600 font-redhatRegular text-sm">(Optional)</span>
                </p>
                <p className="text-sm text-secondary600 font-redhatRegular tracking-wide mb-6">
                    (May be used for contests or social media)
                </p>

                <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-lg py-6 px-4 text-center transition-colors ${isDragging
                        ? 'border-primaryBg bg-orange-50'
                        : 'border-secondary300 bg-white hover:border-orange-300'
                        }`}
                >
                    <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleFileInput}
                        className="hidden"
                        id="file-input"
                    />
                    <label htmlFor="file-input" className="cursor-pointer block">
                        <Upload className="w-8 h-8 text-primaryBg mx-auto mb-3" />
                        <span className="text-primaryBg font-redhatRegular ">Upload Here</span>
                    </label>
                </div>
            </div>

            {/* Right Column - Preview Area */}
            <div>
                <h2 className="text-lg font-redhatMedium text-secondarytext mb-4">Preview</h2>

                <div className="grid grid-cols-4 gap-3">
                    {uploadedFiles.map((file) => (
                        <div key={file.id} className="relative aspect-square">
                            <Image
                                src={file.src}
                                alt="Uploaded"
                                className="w-full h-full object-cover rounded-lg border border-gray-200"
                            />
                            <button
                                onClick={() => removeFile(file.id)}
                                className="absolute -top-2 -right-2 bg-gray-800 text-white rounded-full p-1 hover:bg-gray-700 transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    ))}

                    {/* Upload box inside grid (optional additional upload) */}
                    {uploadedFiles.length < 4 && (
                        <label htmlFor="file-input-grid" className="aspect-square cursor-pointer">
                            <div className="w-full h-full border-2 border-dashed border-gray-300 rounded-lg hover:border-orange-300 flex items-center justify-center transition-colors bg-white hover:bg-orange-50">
                                <input
                                    type="file"
                                    multiple
                                    accept="image/*"
                                    onChange={handleFileInput}
                                    className="hidden"
                                    id="file-input-grid"
                                />
                                <Upload className="w-5 h-5 text-primaryBg" />
                            </div>
                        </label>
                    )}
                </div>
            </div>
        </div>

    );
}
