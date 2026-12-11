"use client";

import { Button } from "@/shared/ui/button";
import { Editor } from "@tinymce/tinymce-react";
import { useRef } from "react";
import type { Editor as TinyMceEditor } from "tinymce";

const TinyMCEEditor = () => {
  const editorRef = useRef<TinyMceEditor | null>(null);

  // const saveContent = () => {};

  const getContent = () => {
    const typedContent = editorRef.current?.getContent({
      format: "html",
    });

    if (!typedContent) return;

    const blockElement = document.createElement("div");
    blockElement.setAttribute("class", "block");
    blockElement.innerHTML = typedContent;

    const chunks: { order: number; content: string }[] = [];
    let order = 0;
    for (const block of blockElement.querySelectorAll("div.block")) {
      chunks.push({ order, content: block.innerHTML });
      order += 1;
    }

    console.log("Raw HTML:", typedContent);
    console.log("Parsed HTML:", blockElement.innerHTML);
    console.log(
      "Found blocks:",
      blockElement.querySelectorAll("div.block").length,
    );
    console.log(chunks);
  };
  return (
    <>
      <Editor
        apiKey="no-api-key"
        tinymceScriptSrc="/js/tinymce/tinymce.min.js"
        licenseKey="gpl"
        onInit={(_evt, editor) => (editorRef.current = editor)}
        initialValue="<div class='block'>You can create a posts from dashboard.</div>"
        init={{
          height: 500,
          menubar: false,
          forced_root_block: "div",
          forced_root_block_attrs: {
            class: "block",
          },
          plugins: [
            "advlist",
            "autolink",
            "lists",
            "link",
            "image",
            "charmap",
            "anchor",
            "searchreplace",
            "visualblocks",
            "code",
            "fullscreen",
            "insertdatetime",
            "media",
            "table",
            "preview",
            "help",
            "wordcount",
          ],
          toolbar:
            "undo redo | blocks | " +
            "bold italic forecolor | alignleft aligncenter " +
            "alignright alignjustify | bullist numlist outdent indent | " +
            "removeformat | help" +
            "sizeselect  | fontselect | fontsize",
          content_style:
            "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }",
          font_size_formats:
            "8pt 9pt 10pt 11pt 12pt 14pt 18pt 24pt 30pt 36pt 48pt 60pt 72pt 96pt",
          content_css: "dark",
          skin: "oxide-dark",
        }}
      />
      <Button onClick={getContent}>Log editor content</Button>
    </>
  );
};

export default TinyMCEEditor;
