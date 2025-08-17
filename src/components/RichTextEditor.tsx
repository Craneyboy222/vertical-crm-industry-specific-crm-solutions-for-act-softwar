import React, { useState } from 'react';
import { Editor, EditorState, RichUtils } from 'draft-js';
import 'draft-js/dist/Draft.css';

const RichTextEditor: React.FC = () => {
  const [editorState, setEditorState] = useState(() => EditorState.createEmpty());

  const handleKeyCommand = (command: string, editorState: EditorState) => {
    const newState = RichUtils.handleKeyCommand(editorState, command);
    if (newState) {
      setEditorState(newState);
      return 'handled';
    }
    return 'not-handled';
  };

  const onBoldClick = () => {
    setEditorState(RichUtils.toggleInlineStyle(editorState, 'BOLD'));
  };

  return (
    <div className="p-4 border rounded">
      <button onClick={onBoldClick} className="px-2 py-1 mr-2 bg-blue-500 text-white rounded">Bold</button>
      <div className="border p-2 mt-2">
        <Editor editorState={editorState} handleKeyCommand={handleKeyCommand} onChange={setEditorState} />
      </div>
    </div>
  );
};

export default RichTextEditor;
