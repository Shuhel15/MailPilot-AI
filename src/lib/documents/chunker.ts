
import "server-only";

import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import type { Document } from "@langchain/core/documents";

const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 1200,
  chunkOverlap: 100,
  separators: ["\n\n", "\n", ". ", " ", ""],
});

const resumeHeadings = [
  "Professional Summary",
  "Education",
  "Experience",
  "Projects",
  "Technical Skills",
];

const projectNames = [
  "DocMesh",
  "Eduvora",
  "SpeaklyAI",
];

function splitResumeSections(text: string) {
  const lines = text.split("\n");

  const sections: {
    title: string;
    content: string[];
  }[] = [];

  let currentTitle = "General Information";
  let currentContent: string[] = [];

  for (const line of lines) {
    const trimmedLine = line.trim();

    const heading = resumeHeadings.find(
      (item) =>
        item.toLowerCase() === trimmedLine.toLowerCase()
    );

    if (heading) {
      if (currentContent.length > 0) {
        sections.push({
          title: currentTitle,
          content: currentContent,
        });
      }

      currentTitle = heading;
      currentContent = [];
      continue;
    }

    currentContent.push(line);
  }

  if (currentContent.length > 0) {
    sections.push({
      title: currentTitle,
      content: currentContent,
    });
  }

  return sections;
}

function splitProjects(lines: string[]) {
  const projects: {
    title: string;
    content: string[];
  }[] = [];

  let currentProject = "Other Projects";
  let currentContent: string[] = [];

  for (const line of lines) {
    const trimmedLine = line.trim();

    const matchedProject = projectNames.find(
      (name) =>
        trimmedLine.toLowerCase().startsWith(name.toLowerCase())
    );

    if (matchedProject) {
      if (currentContent.length > 0) {
        projects.push({
          title: currentProject,
          content: currentContent,
        });
      }

      currentProject = matchedProject;
      currentContent = [line];
      continue;
    }

    currentContent.push(line);
  }

  if (currentContent.length > 0) {
    projects.push({
      title: currentProject,
      content: currentContent,
    });
  }

  return projects;
}

export async function chunkDocument(document: Document) {
  const cleanedText = document.pageContent
    .replace(/--\s*\d+\s+of\s+\d+\s+--/gi, "")
    .trim();

  const sections = splitResumeSections(cleanedText);

  const finalChunks: Document[] = [];

  for (const section of sections) {
    const sectionText = section.content.join("\n").trim();

    if (!sectionText) continue;

    const groups =
      section.title === "Projects"
        ? splitProjects(section.content)
        : [
            {
              title: section.title,
              content: section.content,
            },
          ];

    for (const group of groups) {
      const groupText = group.content.join("\n").trim();

      if (!groupText) continue;

      const sectionDocument = {
        pageContent: groupText,
        metadata: {
          ...document.metadata,
          section: section.title,
          project:
            section.title === "Projects"
              ? group.title
              : undefined,
        },
      };

      const chunks = await splitter.splitDocuments([
        sectionDocument,
      ]);

      finalChunks.push(
        ...chunks.filter(
          (chunk) => chunk.pageContent.trim().length > 30
        )
      );
    }
  }

  return finalChunks;
}
