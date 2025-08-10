'use client'

import React, { useState, useEffect } from 'react';
import { EditorState, convertToRaw, convertFromRaw } from 'draft-js';
import { Editor } from 'react-draft-wysiwyg';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';

const RichTextEditor = ({ value, onChange, className }) => {
  const [editorState, setEditorState] = useState(EditorState.createEmpty());

  useEffect(() => {
    if (value) {
      try {
        // Check if value is already raw Draft.js content
        const content = typeof value === 'string' 
          ? convertFromRaw(JSON.parse(value))
          : convertFromRaw(value);
        setEditorState(EditorState.createWithContent(content));
      } catch (error) {
        // If parsing fails, treat as empty content
        setEditorState(EditorState.createEmpty());
      }
    } else {
      setEditorState(EditorState.createEmpty());
    }
  }, [value]);

  const onEditorStateChange = (newEditorState) => {
    setEditorState(newEditorState);
    const content = convertToRaw(newEditorState.getCurrentContent());
    onChange(content);
  };

  return (
    <div className={`border border-gray-600 rounded-md ${className}`}>
      <Editor
        editorState={editorState}
        onEditorStateChange={onEditorStateChange}
        toolbar={{
          options: ['inline', 'blockType', 'fontSize', 'list', 'textAlign', 'link', 'embedded', 'image', 'remove', 'history'],
          inline: { inDropdown: true },
          list: { inDropdown: true },
          textAlign: { inDropdown: true },
          link: { inDropdown: true },
          history: { inDropdown: true },
          image: {
            uploadCallback: (file) => {
              // You would implement your image upload logic here
              return new Promise((resolve) => {
                const reader = new FileReader();
                reader.onload = (e) => {
                  resolve({ data: { link: e.target.result } });
                };
                reader.readAsDataURL(file);
              });
            },
            alt: { present: true, mandatory: false },
            defaultSize: { height: 'auto', width: '100%' }
          }
        }}
        editorClassName="px-4 py-3 min-h-[200px] bg-gray-700 text-gray-200"
        toolbarClassName="bg-gray-750 border-b border-gray-600"
      />
    </div>
  );
};

export default RichTextEditor;