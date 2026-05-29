import React from 'react';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '../ckeditor/ckeditor';

const CKEditorInput = ({ value, onChange }) => {
  try {
    return (
      <CKEditor
        editor={ClassicEditor}
        data={value || ''}
        onChange={(event, editor) => {
          const data = editor.getData();
          onChange({ target: { value: data } });
        }}
      />
    );
  } catch (err) {
    console.error('CKEditor Error:', err);
    return <div>Editor failed to load</div>;
  }
};

export default CKEditorInput;