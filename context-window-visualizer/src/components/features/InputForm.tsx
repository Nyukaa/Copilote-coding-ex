import React, { useState } from 'react';
import { useContextStore, ContextItem } from '../../stores/contextStore';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card } from '../ui/Card';

export const InputForm: React.FC = () => {
  const { addItem } = useContextStore();
  const [contentType, setContentType] = useState<'message' | 'prompt' | 'file' | 'image'>('message');
  const [content, setContent] = useState('');
  const [imageTokens, setImageTokens] = useState(100);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contentType === 'image') {
      addItem({ type: 'image', content: `Image Placeholder (${imageTokens} tokens)` });
    } else if (content) {
      addItem({ type: contentType, content });
    }
    setContent('');
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const text = await file.text();
      addItem({ type: 'file', content: `File: ${file.name}\n\n${text}` });
    }
  };

  return (
    <Card className="bg-gray-800">
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <select
            value={contentType}
            onChange={(e) => setContentType(e.target.value as any)}
            className="p-2 rounded bg-gray-700"
          >
            <option value="message">Message</option>
            <option value="prompt">System Prompt</option>
            <option value="file">File</option>
            <option value="image">Image</option>
          </select>
        </div>
        {contentType === 'file' ? (
          <Input type="file" onChange={handleFileChange} className="text-white"/>
        ) : contentType === 'image' ? (
          <div>
            <label>Image Token Estimate</label>
            <Input
              type="number"
              value={imageTokens}
              onChange={(e) => setImageTokens(Number(e.target.value))}
              className="text-black"
            />
          </div>
        ) : (
          <Input
            type="text"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={`Enter ${contentType}...`}
            className="text-black"
          />
        )}
        <div className="mt-4">
          <Button type="submit">Add Item</Button>
        </div>
      </form>
    </Card>
  );
};
